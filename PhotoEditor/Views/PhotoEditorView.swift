import SwiftUI

struct PhotoEditorView: View {
    @ObservedObject var viewModel: PhotoEditorViewModel
    @State private var showResetAlert = false

    var body: some View {
        VStack(spacing: 0) {
            editorToolbar

            ZStack {
                Color.black

                if let image = viewModel.editedImage {
                    Image(uiImage: image)
                        .resizable()
                        .scaledToFit()
                        .padding(.horizontal, 8)
                        .animation(.easeInOut(duration: 0.2), value: viewModel.editedImage)
                }

                if viewModel.isProcessing {
                    ProgressView()
                        .tint(.white)
                        .padding(20)
                        .background(.ultraThinMaterial)
                        .clipShape(Circle())
                }
            }
            .frame(maxWidth: .infinity, maxHeight: .infinity)

            editorControls
        }
        .background(Color.black)
        .alert("Foto salva!", isPresented: $viewModel.showSaveSuccess) {
            Button("OK", role: .cancel) {}
        } message: {
            Text("A imagem editada foi salva na sua galeria.")
        }
        .alert("Erro", isPresented: .constant(viewModel.errorMessage != nil)) {
            Button("OK", role: .cancel) {
                viewModel.errorMessage = nil
            }
        } message: {
            Text(viewModel.errorMessage ?? "")
        }
        .alert("Redefinir edições?", isPresented: $showResetAlert) {
            Button("Cancelar", role: .cancel) {}
            Button("Redefinir", role: .destructive) {
                viewModel.resetEdits()
            }
        } message: {
            Text("Todas as alterações serão desfeitas.")
        }
    }

    private var editorToolbar: some View {
        HStack {
            Button {
                viewModel.originalImage = nil
                viewModel.editedImage = nil
            } label: {
                Image(systemName: "chevron.left")
                    .font(.body.weight(.semibold))
            }

            Spacer()

            Text("Editar")
                .font(.headline)

            Spacer()

            Button {
                showResetAlert = true
            } label: {
                Image(systemName: "arrow.counterclockwise")
            }
            .disabled(!viewModel.adjustments.hasChanges && viewModel.selectedFilter == .original)

            Button {
                viewModel.saveToPhotoLibrary()
            } label: {
                Image(systemName: "square.and.arrow.down")
                    .font(.body.weight(.semibold))
            }
        }
        .padding(.horizontal, 20)
        .padding(.vertical, 12)
        .foregroundStyle(.white)
        .background(Color.black.opacity(0.95))
    }

    private var editorControls: some View {
        VStack(spacing: 0) {
            tabSelector

            Group {
                switch viewModel.selectedTab {
                case .filters:
                    FilterStripView(viewModel: viewModel)
                case .adjust:
                    AdjustmentPanelView(viewModel: viewModel)
                case .crop:
                    CropRotatePanelView(viewModel: viewModel)
                }
            }
            .frame(height: 140)
            .background(Color(white: 0.08))
        }
    }

    private var tabSelector: some View {
        HStack(spacing: 0) {
            ForEach(EditorTab.allCases) { tab in
                Button {
                    withAnimation(.easeInOut(duration: 0.2)) {
                        viewModel.selectedTab = tab
                    }
                } label: {
                    VStack(spacing: 6) {
                        Image(systemName: tab.icon)
                            .font(.system(size: 18))
                        Text(tab.rawValue)
                            .font(.caption2.weight(.medium))
                    }
                    .frame(maxWidth: .infinity)
                    .padding(.vertical, 12)
                    .foregroundStyle(viewModel.selectedTab == tab ? .white : .gray)
                    .background(
                        viewModel.selectedTab == tab
                            ? Color.white.opacity(0.1)
                            : Color.clear
                    )
                }
            }
        }
        .background(Color(white: 0.06))
    }
}
