# Diagram previews

The editable Mermaid sources in this folder describe the planned design.

## Sitemap

```mermaid
flowchart TD
    H[Personal Portfolio - single page] --> N[Header and navigation]
    N --> L[Language selector: KK / RU / EN]
    N --> T[Theme switch: Light / Dark]
    N --> I[Introduction]
    N --> E[Education]
    N --> S[Subjects and skills]
    N --> A[Activities and interests]
    N --> P[Projects]
    N --> F[Future plans]
    N --> C[Contact]
    N --> R[Privacy]
    C --> G[External GitHub profile]
```

## UML sequence diagram

```mermaid
sequenceDiagram
    actor V as Visitor
    participant UI as Browser interface
    participant LC as Language and theme controller
    participant D as Translation dictionary
    V->>UI: Open portfolio
    UI->>LC: Initialize default language (en)
    LC->>D: Read English strings
    D-->>LC: Content and metadata
    LC-->>UI: Set English content and html lang
    V->>UI: Select KK, RU or EN
    UI->>LC: Request selected language
    LC->>D: Read selected language strings
    D-->>LC: Translated content and metadata
    LC-->>UI: Update text, metadata, lang and control state
    UI-->>V: Display translated page at current section
    V->>UI: Toggle theme
    UI->>LC: Request theme change
    LC-->>UI: Update theme state and control label
    UI-->>V: Display selected theme
```

## UML component diagram

```mermaid
flowchart LR
    V[Visitor] --> B[Web browser]
    subgraph Host[InfinityFree static hosting]
        H[index.html - semantic structure]
        C[styles.css - responsive layout and theme variables]
        A[app.js - language and theme controller]
        T[translations.js - KK RU EN dictionary]
    end
    B -->|HTTPS requests| H
    H -->|Loads| C
    H -->|Loads| T
    H -->|Loads| A
    A -->|Reads| T
    A -->|Updates DOM and metadata| H
    B -->|HTTPS external link| G[GitHub profile]
```
