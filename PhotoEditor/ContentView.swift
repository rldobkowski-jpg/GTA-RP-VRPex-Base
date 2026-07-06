import SwiftUI

struct ContentView: View {
    @StateObject private var viewModel = PhotoEditorViewModel()

    var body: some View {
        NavigationStack {
            Group {
                if viewModel.hasImage {
                    PhotoEditorView(viewModel: viewModel)
                } else {
                    HomeView(viewModel: viewModel)
                }
            }
            .navigationBarTitleDisplayMode(.inline)
        }
        .preferredColorScheme(.dark)
    }
}

#Preview {
    ContentView()
}
