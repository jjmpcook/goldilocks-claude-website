#import <AVFoundation/AVFoundation.h>
#import <CoreGraphics/CoreGraphics.h>
#import <CoreVideo/CoreVideo.h>
#import <Foundation/Foundation.h>
#import <ImageIO/ImageIO.h>
#import <math.h>
#import <unistd.h>

static CGFloat Smoothstep(CGFloat value) {
    return value * value * (3.0 - 2.0 * value);
}

int main(int argc, const char *argv[]) {
    @autoreleasepool {
        if (argc != 3) {
            fprintf(stderr, "Usage: make-cart-approach-video <source-image> <output-mp4>\n");
            return 2;
        }

        NSString *sourcePath = [NSString stringWithUTF8String:argv[1]];
        NSString *outputPath = [NSString stringWithUTF8String:argv[2]];
        NSURL *sourceURL = [NSURL fileURLWithPath:sourcePath];
        NSURL *outputURL = [NSURL fileURLWithPath:outputPath];

        CGImageSourceRef imageSource = CGImageSourceCreateWithURL((__bridge CFURLRef)sourceURL, NULL);
        if (!imageSource) {
            fprintf(stderr, "Could not read the source image.\n");
            return 2;
        }
        CGImageRef sourceImage = CGImageSourceCreateImageAtIndex(imageSource, 0, NULL);
        CFRelease(imageSource);
        if (!sourceImage) {
            fprintf(stderr, "Could not decode the source image.\n");
            return 2;
        }

        NSFileManager *files = NSFileManager.defaultManager;
        [files createDirectoryAtURL:outputURL.URLByDeletingLastPathComponent
        withIntermediateDirectories:YES
                         attributes:nil
                              error:nil];
        if ([files fileExistsAtPath:outputPath]) {
            [files removeItemAtURL:outputURL error:nil];
        }

        const int canvasWidth = 1920;
        const int canvasHeight = 1080;
        const int32_t framesPerSecond = 30;
        const int durationSeconds = 6;
        const int frameCount = framesPerSecond * durationSeconds;

        NSError *writerError = nil;
        AVAssetWriter *writer = [[AVAssetWriter alloc] initWithURL:outputURL
                                                          fileType:AVFileTypeMPEG4
                                                             error:&writerError];
        if (!writer) {
            fprintf(stderr, "%s\n", writerError.localizedDescription.UTF8String);
            CGImageRelease(sourceImage);
            return 2;
        }

        NSDictionary *compression = @{
            AVVideoAverageBitRateKey: @10000000,
            AVVideoProfileLevelKey: AVVideoProfileLevelH264HighAutoLevel,
        };
        NSDictionary *videoSettings = @{
            AVVideoCodecKey: AVVideoCodecTypeH264,
            AVVideoWidthKey: @(canvasWidth),
            AVVideoHeightKey: @(canvasHeight),
            AVVideoCompressionPropertiesKey: compression,
        };
        AVAssetWriterInput *input = [AVAssetWriterInput assetWriterInputWithMediaType:AVMediaTypeVideo
                                                                       outputSettings:videoSettings];
        input.expectsMediaDataInRealTime = NO;

        NSDictionary *pixelBufferAttributes = @{
            (NSString *)kCVPixelBufferPixelFormatTypeKey: @(kCVPixelFormatType_32BGRA),
            (NSString *)kCVPixelBufferWidthKey: @(canvasWidth),
            (NSString *)kCVPixelBufferHeightKey: @(canvasHeight),
            (NSString *)kCVPixelBufferCGImageCompatibilityKey: @YES,
            (NSString *)kCVPixelBufferCGBitmapContextCompatibilityKey: @YES,
        };
        AVAssetWriterInputPixelBufferAdaptor *adaptor =
            [AVAssetWriterInputPixelBufferAdaptor assetWriterInputPixelBufferAdaptorWithAssetWriterInput:input
                                                                               sourcePixelBufferAttributes:pixelBufferAttributes];

        if (![writer canAddInput:input]) {
            fprintf(stderr, "Could not configure the video encoder.\n");
            CGImageRelease(sourceImage);
            return 2;
        }
        [writer addInput:input];

        if (![writer startWriting]) {
            fprintf(stderr, "%s\n", writer.error.localizedDescription.UTF8String);
            CGImageRelease(sourceImage);
            return 2;
        }
        [writer startSessionAtSourceTime:kCMTimeZero];

        CGFloat canvasW = canvasWidth;
        CGFloat canvasH = canvasHeight;
        CGFloat sourceW = CGImageGetWidth(sourceImage);
        CGFloat sourceH = CGImageGetHeight(sourceImage);
        CGFloat fitScale = MIN(canvasW / sourceW, canvasH / sourceH);
        CGFloat startScale = 0.24;
        CGFloat endScale = 1.20;
        CGFloat startBaseWidth = sourceW * fitScale * startScale;
        CGFloat startBaseHeight = sourceH * fitScale * startScale;
        CGPoint startCenter = CGPointMake(
            canvasW - 64.0 - startBaseWidth / 2.0,
            48.0 + startBaseHeight / 2.0
        );
        CGPoint endCenter = CGPointMake(810.0, 570.0);
        CGColorSpaceRef colorSpace = CGColorSpaceCreateDeviceRGB();

        for (int frame = 0; frame < frameCount; frame++) {
            @autoreleasepool {
                while (!input.readyForMoreMediaData) {
                    usleep(2000);
                }

                CVPixelBufferRef pixelBuffer = NULL;
                CVReturn result = CVPixelBufferPoolCreatePixelBuffer(NULL, adaptor.pixelBufferPool, &pixelBuffer);
                if (result != kCVReturnSuccess || !pixelBuffer) {
                    fprintf(stderr, "Could not allocate frame %d.\n", frame);
                    CGColorSpaceRelease(colorSpace);
                    CGImageRelease(sourceImage);
                    return 2;
                }

                CVPixelBufferLockBaseAddress(pixelBuffer, 0);
                CGContextRef context = CGBitmapContextCreate(
                    CVPixelBufferGetBaseAddress(pixelBuffer),
                    canvasWidth,
                    canvasHeight,
                    8,
                    CVPixelBufferGetBytesPerRow(pixelBuffer),
                    colorSpace,
                    kCGBitmapByteOrder32Little | kCGImageAlphaPremultipliedFirst
                );
                if (!context) {
                    fprintf(stderr, "Could not draw frame %d.\n", frame);
                    CVPixelBufferUnlockBaseAddress(pixelBuffer, 0);
                    CVPixelBufferRelease(pixelBuffer);
                    CGColorSpaceRelease(colorSpace);
                    CGImageRelease(sourceImage);
                    return 2;
                }

                CGContextSetRGBFillColor(context, 1.0, 1.0, 1.0, 1.0);
                CGContextFillRect(context, CGRectMake(0, 0, canvasW, canvasH));

                CGFloat progress = (CGFloat)frame / (CGFloat)(frameCount - 1);
                CGFloat eased = Smoothstep(progress);
                CGFloat perspectiveScale = startScale * pow(endScale / startScale, eased);
                CGFloat drawWidth = sourceW * fitScale * perspectiveScale;
                CGFloat drawHeight = sourceH * fitScale * perspectiveScale;
                CGFloat centerX = startCenter.x + (endCenter.x - startCenter.x) * eased;
                CGFloat centerY = startCenter.y + (endCenter.y - startCenter.y) * eased
                    + sin(progress * M_PI * 5.0) * 3.5 * sin(progress * M_PI);
                CGFloat angle = sin(progress * M_PI) * -0.0045;

                CGContextSaveGState(context);
                CGContextTranslateCTM(context, centerX, centerY);
                CGContextRotateCTM(context, angle);
                CGContextSetInterpolationQuality(context, kCGInterpolationHigh);
                CGContextDrawImage(
                    context,
                    CGRectMake(-drawWidth / 2.0, -drawHeight / 2.0, drawWidth, drawHeight),
                    sourceImage
                );
                CGContextRestoreGState(context);

                CGContextRelease(context);
                CVPixelBufferUnlockBaseAddress(pixelBuffer, 0);

                CMTime presentationTime = CMTimeMake(frame, framesPerSecond);
                if (![adaptor appendPixelBuffer:pixelBuffer withPresentationTime:presentationTime]) {
                    fprintf(stderr, "Could not append frame %d.\n", frame);
                    CVPixelBufferRelease(pixelBuffer);
                    CGColorSpaceRelease(colorSpace);
                    CGImageRelease(sourceImage);
                    return 2;
                }
                CVPixelBufferRelease(pixelBuffer);
            }
        }

        [input markAsFinished];
        dispatch_semaphore_t finished = dispatch_semaphore_create(0);
        [writer finishWritingWithCompletionHandler:^{
            dispatch_semaphore_signal(finished);
        }];
        dispatch_semaphore_wait(finished, DISPATCH_TIME_FOREVER);

        CGColorSpaceRelease(colorSpace);
        CGImageRelease(sourceImage);

        if (writer.status != AVAssetWriterStatusCompleted) {
            fprintf(stderr, "%s\n", writer.error.localizedDescription.UTF8String);
            return 2;
        }

        printf("%s\n", outputPath.UTF8String);
        return 0;
    }
}
