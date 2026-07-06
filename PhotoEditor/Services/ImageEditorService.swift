import CoreImage
import CoreImage.CIFilterBuiltins
import UIKit

final class ImageEditorService {
    private let context = CIContext(options: [.useSoftwareRenderer: false])

    func applyEdits(
        to image: UIImage,
        filter: PhotoFilter,
        adjustments: ImageAdjustments
    ) -> UIImage? {
        guard let ciImage = CIImage(image: image) else { return nil }

        var output = ciImage

        if let filterName = filter.ciFilterName,
           let photoFilter = CIFilter(name: filterName) {
            photoFilter.setValue(output, forKey: kCIInputImageKey)
            if filter == .vivid {
                photoFilter.setValue(1.0, forKey: "inputAmount")
            }
            if let filtered = photoFilter.outputImage {
                output = filtered
            }
        }

        let colorControls = CIFilter.colorControls()
        colorControls.inputImage = output
        colorControls.brightness = Float(adjustments.brightness)
        colorControls.contrast = Float(adjustments.contrast)
        colorControls.saturation = Float(adjustments.saturation)
        if let adjusted = colorControls.outputImage {
            output = adjusted
        }

        if adjustments.exposure != 0 {
            let exposureFilter = CIFilter.exposureAdjust()
            exposureFilter.inputImage = output
            exposureFilter.ev = Float(adjustments.exposure)
            if let exposed = exposureFilter.outputImage {
                output = exposed
            }
        }

        if adjustments.rotation != 0 {
            let radians = adjustments.rotation * .pi / 180
            let transform = CGAffineTransform(rotationAngle: radians)
            output = output.transformed(by: transform)
        }

        guard let cgImage = context.createCGImage(output, from: output.extent) else {
            return nil
        }

        return UIImage(cgImage: cgImage, scale: image.scale, orientation: image.imageOrientation)
    }

    func thumbnail(for image: UIImage, filter: PhotoFilter, size: CGSize = CGSize(width: 72, height: 72)) -> UIImage? {
        let scale = image.size.width > 0 ? min(size.width / image.size.width, size.height / image.size.height) : 1
        let targetSize = CGSize(width: image.size.width * scale, height: image.size.height * scale)

        UIGraphicsBeginImageContextWithOptions(targetSize, false, 0)
        defer { UIGraphicsEndImageContext() }

        image.draw(in: CGRect(origin: .zero, size: targetSize))
        guard let resized = UIGraphicsGetImageFromCurrentImageContext() else { return nil }

        return applyEdits(to: resized, filter: filter, adjustments: .neutral)
    }
}
