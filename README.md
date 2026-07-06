# PhotoEditor — App de Edição de Fotos para iPhone

Aplicativo nativo iOS desenvolvido em **SwiftUI** para editar fotos diretamente no iPhone.

## Funcionalidades

- **Galeria e câmera** — escolha uma foto existente ou tire uma nova
- **10 filtros** — Original, Vívido, Noir, Chrome, Desbotado, Instantâneo, Mono, Process, Tonal e Transfer
- **Ajustes manuais** — brilho, contraste, saturação e exposição com sliders em tempo real
- **Rotação** — gire a imagem 90° para esquerda ou direita
- **Salvar** — exporte a foto editada para a galeria do iPhone
- **Interface escura** — design moderno com gradientes roxo/rosa

## Requisitos

- macOS com **Xcode 15+**
- iPhone com **iOS 17+** (ou Simulador)
- Conta Apple Developer para instalar em dispositivo físico

## Como executar

1. Clone o repositório
2. Abra `PhotoEditor.xcodeproj` no Xcode
3. Selecione seu iPhone ou o Simulador como destino
4. Configure o **Team** em *Signing & Capabilities* (necessário para dispositivo físico)
5. Pressione **⌘R** para compilar e executar

## Estrutura do projeto

```
PhotoEditor/
├── PhotoEditorApp.swift          # Ponto de entrada
├── ContentView.swift             # Navegação principal
├── Models/
│   └── PhotoFilter.swift         # Filtros e ajustes
├── Services/
│   └── ImageEditorService.swift  # Processamento Core Image
├── ViewModels/
│   └── PhotoEditorViewModel.swift
└── Views/
    ├── HomeView.swift            # Tela inicial
    ├── PhotoEditorView.swift     # Editor principal
    ├── FilterStripView.swift     # Carrossel de filtros
    ├── AdjustmentPanelView.swift # Sliders de ajuste
    ├── CropRotatePanelView.swift # Rotação
    └── CameraPicker.swift        # Integração com câmera
```

## Permissões

O app solicita acesso a:

- **Galeria de fotos** — para selecionar e salvar imagens
- **Câmera** — para capturar novas fotos

As descrições estão configuradas em `Info.plist` em português.

## Tecnologias

| Tecnologia | Uso |
|---|---|
| SwiftUI | Interface do usuário |
| PhotosUI | Seletor de fotos da galeria |
| Core Image | Filtros e ajustes de imagem |
| UIKit | Câmera e salvamento na galeria |

## Próximos passos sugeridos

- Recorte com proporções (1:1, 4:3, 16:9)
- Compartilhamento via Share Sheet
- Desfazer/refazer histórico de edições
- Ícone personalizado do app

## Licença

MIT
