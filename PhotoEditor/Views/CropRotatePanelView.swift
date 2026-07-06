import SwiftUI

struct CropRotatePanelView: View {
    @ObservedObject var viewModel: PhotoEditorViewModel

    var body: some View {
        VStack(spacing: 24) {
            Text("Girar imagem")
                .font(.caption.weight(.medium))
                .foregroundStyle(.secondary)

            HStack(spacing: 40) {
                RotateButton(title: "Esquerda", icon: "rotate.left") {
                    viewModel.rotateLeft()
                }

                VStack(spacing: 4) {
                    Text("\(Int(viewModel.adjustments.rotation))°")
                        .font(.title2.monospacedDigit().weight(.semibold))
                    Text("rotação")
                        .font(.caption2)
                        .foregroundStyle(.secondary)
                }

                RotateButton(title: "Direita", icon: "rotate.right") {
                    viewModel.rotateRight()
                }
            }
        }
        .frame(maxWidth: .infinity, maxHeight: .infinity)
        .padding(.vertical, 20)
    }
}

struct RotateButton: View {
    let title: String
    let icon: String
    let action: () -> Void

    var body: some View {
        Button(action: action) {
            VStack(spacing: 8) {
                Image(systemName: icon)
                    .font(.title2)
                    .frame(width: 56, height: 56)
                    .background(Color.white.opacity(0.12))
                    .clipShape(Circle())

                Text(title)
                    .font(.caption2)
                    .foregroundStyle(.secondary)
            }
        }
        .foregroundStyle(.white)
    }
}
