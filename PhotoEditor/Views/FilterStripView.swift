import SwiftUI

struct FilterStripView: View {
    @ObservedObject var viewModel: PhotoEditorViewModel

    var body: some View {
        ScrollView(.horizontal, showsIndicators: false) {
            HStack(spacing: 14) {
                ForEach(PhotoFilter.allCases) { filter in
                    FilterThumbnailView(
                        filter: filter,
                        isSelected: viewModel.selectedFilter == filter,
                        thumbnail: viewModel.filterThumbnail(for: filter)
                    ) {
                        viewModel.selectFilter(filter)
                    }
                }
            }
            .padding(.horizontal, 20)
            .padding(.vertical, 16)
        }
    }
}

struct FilterThumbnailView: View {
    let filter: PhotoFilter
    let isSelected: Bool
    let thumbnail: UIImage?
    let onTap: () -> Void

    var body: some View {
        Button(action: onTap) {
            VStack(spacing: 8) {
                ZStack {
                    if let thumbnail {
                        Image(uiImage: thumbnail)
                            .resizable()
                            .scaledToFill()
                    } else {
                        Color.gray.opacity(0.3)
                        Image(systemName: filter.previewIcon)
                            .foregroundStyle(.white.opacity(0.6))
                    }
                }
                .frame(width: 72, height: 72)
                .clipShape(RoundedRectangle(cornerRadius: 12))
                .overlay(
                    RoundedRectangle(cornerRadius: 12)
                        .stroke(isSelected ? Color.purple : Color.clear, lineWidth: 3)
                )

                Text(filter.rawValue)
                    .font(.caption2)
                    .foregroundStyle(isSelected ? .white : .gray)
                    .lineLimit(1)
            }
        }
        .buttonStyle(.plain)
    }
}
