import Photos
import SwiftUI
import UIKit

@MainActor
final class PhotoEditorViewModel: ObservableObject {
    @Published var originalImage: UIImage?
    @Published var editedImage: UIImage?
    @Published var selectedFilter: PhotoFilter = .original
    @Published var adjustments: ImageAdjustments = .neutral
    @Published var selectedTab: EditorTab = .filters
    @Published var isProcessing = false
    @Published var showSaveSuccess = false
    @Published var errorMessage: String?

    private let editorService = ImageEditorService()
    private var renderTask: Task<Void, Never>?

    var hasImage: Bool { originalImage != nil }

    func loadImage(_ image: UIImage) {
        originalImage = image
        selectedFilter = .original
        adjustments = .neutral
        editedImage = image
        renderEdits()
    }

    func selectFilter(_ filter: PhotoFilter) {
        selectedFilter = filter
        renderEdits()
    }

    func updateAdjustments(_ newAdjustments: ImageAdjustments) {
        adjustments = newAdjustments
        renderEditsDebounced()
    }

    func rotateLeft() {
        adjustments.rotation -= 90
        if adjustments.rotation <= -360 { adjustments.rotation = 0 }
        renderEdits()
    }

    func rotateRight() {
        adjustments.rotation += 90
        if adjustments.rotation >= 360 { adjustments.rotation = 0 }
        renderEdits()
    }

    func resetEdits() {
        selectedFilter = .original
        adjustments = .neutral
        renderEdits()
    }

    func filterThumbnail(for filter: PhotoFilter) -> UIImage? {
        guard let originalImage else { return nil }
        return editorService.thumbnail(for: originalImage, filter: filter)
    }

    private func renderEditsDebounced() {
        renderTask?.cancel()
        renderTask = Task {
            try? await Task.sleep(nanoseconds: 80_000_000)
            guard !Task.isCancelled else { return }
            renderEdits()
        }
    }

    private func renderEdits() {
        guard let originalImage else {
            editedImage = nil
            return
        }

        isProcessing = true
        let filter = selectedFilter
        let adjustments = adjustments

        Task.detached(priority: .userInitiated) { [editorService] in
            let result = editorService.applyEdits(
                to: originalImage,
                filter: filter,
                adjustments: adjustments
            )

            await MainActor.run {
                self.editedImage = result ?? originalImage
                self.isProcessing = false
            }
        }
    }

    func saveToPhotoLibrary() {
        guard let editedImage else { return }

        PHPhotoLibrary.requestAuthorization(for: .addOnly) { status in
            Task { @MainActor in
                guard status == .authorized || status == .limited else {
                    self.errorMessage = "Permissão negada para salvar na galeria."
                    return
                }

                UIImageWriteToSavedPhotosAlbum(editedImage, nil, nil, nil)
                self.showSaveSuccess = true
            }
        }
    }
}
