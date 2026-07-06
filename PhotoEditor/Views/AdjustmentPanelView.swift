import SwiftUI

struct AdjustmentPanelView: View {
    @ObservedObject var viewModel: PhotoEditorViewModel

    var body: some View {
        ScrollView {
            VStack(spacing: 18) {
                AdjustmentSlider(
                    title: "Brilho",
                    icon: "sun.max",
                    value: viewModel.adjustments.brightness,
                    range: -0.5...0.5,
                    defaultValue: 0
                ) { value in
                    var adj = viewModel.adjustments
                    adj.brightness = value
                    viewModel.updateAdjustments(adj)
                }

                AdjustmentSlider(
                    title: "Contraste",
                    icon: "circle.lefthalf.filled",
                    value: viewModel.adjustments.contrast,
                    range: 0.5...1.5,
                    defaultValue: 1
                ) { value in
                    var adj = viewModel.adjustments
                    adj.contrast = value
                    viewModel.updateAdjustments(adj)
                }

                AdjustmentSlider(
                    title: "Saturação",
                    icon: "drop.fill",
                    value: viewModel.adjustments.saturation,
                    range: 0...2,
                    defaultValue: 1
                ) { value in
                    var adj = viewModel.adjustments
                    adj.saturation = value
                    viewModel.updateAdjustments(adj)
                }

                AdjustmentSlider(
                    title: "Exposição",
                    icon: "light.max",
                    value: viewModel.adjustments.exposure,
                    range: -1...1,
                    defaultValue: 0
                ) { value in
                    var adj = viewModel.adjustments
                    adj.exposure = value
                    viewModel.updateAdjustments(adj)
                }
            }
            .padding(.horizontal, 20)
            .padding(.vertical, 12)
        }
    }
}

struct AdjustmentSlider: View {
    let title: String
    let icon: String
    let value: Double
    let range: ClosedRange<Double>
    let defaultValue: Double
    let onChange: (Double) -> Void

    var body: some View {
        VStack(alignment: .leading, spacing: 6) {
            HStack {
                Label(title, systemImage: icon)
                    .font(.caption.weight(.medium))
                    .foregroundStyle(.secondary)

                Spacer()

                Text(formattedValue)
                    .font(.caption.monospacedDigit())
                    .foregroundStyle(.secondary)
            }

            Slider(value: Binding(
                get: { value },
                set: { onChange($0) }
            ), in: range)
            .tint(.purple)
        }
    }

    private var formattedValue: String {
        String(format: "%.2f", value)
    }
}
