import CoreImage
import UIKit

enum PhotoFilter: String, CaseIterable, Identifiable {
    case original = "Original"
    case vivid = "Vívido"
    case noir = "Noir"
    case chrome = "Chrome"
    case fade = "Desbotado"
    case instant = "Instantâneo"
    case mono = "Mono"
    case process = "Process"
    case tonal = "Tonal"
    case transfer = "Transfer"

    var id: String { rawValue }

    var ciFilterName: String? {
        switch self {
        case .original: return nil
        case .vivid: return "CIVibrance"
        case .noir: return "CIPhotoEffectNoir"
        case .chrome: return "CIPhotoEffectChrome"
        case .fade: return "CIPhotoEffectFade"
        case .instant: return "CIPhotoEffectInstant"
        case .mono: return "CIPhotoEffectMono"
        case .process: return "CIPhotoEffectProcess"
        case .tonal: return "CIPhotoEffectTonal"
        case .transfer: return "CIPhotoEffectTransfer"
        }
    }

    var previewIcon: String {
        switch self {
        case .original: return "photo"
        case .vivid: return "sun.max.fill"
        case .noir: return "moon.fill"
        case .chrome: return "sparkles"
        case .fade: return "cloud.fog.fill"
        case .instant: return "camera.filters"
        case .mono: return "circle.lefthalf.filled"
        case .process: return "wand.and.stars"
        case .tonal: return "slider.horizontal.3"
        case .transfer: return "paintbrush.fill"
        }
    }
}

struct ImageAdjustments: Equatable {
    var brightness: Double = 0
    var contrast: Double = 1
    var saturation: Double = 1
    var exposure: Double = 0
    var rotation: Double = 0

    static let neutral = ImageAdjustments()

    var hasChanges: Bool {
        self != .neutral
    }
}

enum EditorTab: String, CaseIterable, Identifiable {
    case filters = "Filtros"
    case adjust = "Ajustar"
    case crop = "Recortar"

    var id: String { rawValue }

    var icon: String {
        switch self {
        case .filters: return "camera.filters"
        case .adjust: return "slider.horizontal.3"
        case .crop: return "crop.rotate"
        }
    }
}
