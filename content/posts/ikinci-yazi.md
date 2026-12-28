---
title: İkinci Yazi
description: GitHub Markdown Feature Demo
date: 2026-12-28
tags:
  - nextjs
  - markdown
draft: false
---

# GitHub Markdown Feature Demo

A comprehensive showcase of **every** GitHub Flavored Markdown (GFM) feature.

---

## Table of Contents

- [Headings](#headings)
- [Text Formatting](#text-formatting)
- [Blockquotes](#blockquotes)
- [Lists](#lists)
- [Task Lists](#task-lists)
- [Links](#links)
- [Images](#images)
- [Code](#code)
- [Tables](#tables)
- [Horizontal Rules](#horizontal-rules)
- [Footnotes](#footnotes)
- [Alerts / Admonitions](#alerts--admonitions)
- [Collapsed Sections](#collapsed-sections)
- [Emoji](#emoji)
- [Math Expressions](#math-expressions)
- [Mermaid Diagrams](#mermaid-diagrams)
- [GeoJSON / TopoJSON](#geojson--topojson)
- [STL 3D Models](#stl-3d-models)
- [CSV Rendering](#csv-rendering)
- [Keyboard Keys](#keyboard-keys)
- [Subscript & Superscript](#subscript--superscript)
- [Color Chips](#color-chips)
- [Diff Syntax Highlighting](#diff-syntax-highlighting)
- [Escaping Characters](#escaping-characters)
- [Raw HTML](#raw-html)
- [Anchor Links & Heading IDs](#anchor-links--heading-ids)
- [Autolinked References](#autolinked-references)
- [Comments](#comments)

---

## Headings

# Heading 1
## Heading 2
### Heading 3
#### Heading 4
##### Heading 5
###### Heading 6

Alternative syntax for H1 and H2:

Heading 1
=========

Heading 2
---------

---

## Text Formatting

| Style | Syntax | Result |
|---|---|---|
| Bold | `**bold**` or `__bold__` | **bold** |
| Italic | `*italic*` or `_italic_` | *italic* |
| Bold + Italic | `***bold italic***` | ***bold italic*** |
| Strikethrough | `~~strikethrough~~` | ~~strikethrough~~ |
| Highlight (HTML) | `<mark>highlighted</mark>` | <mark>highlighted</mark> |
| Inline code | `` `code` `` | `code` |

---

## Blockquotes

> This is a blockquote.

> Multi-line blockquote.
>
> With a second paragraph.

> **Nested blockquotes:**
>
> > Level 2 nesting
> >
> > > Level 3 nesting

> **Blockquote with other elements:**
>
> - List item inside a quote
> - Another item
>
> *Italic text* and **bold text** inside a quote.
>
> ```python
> print("Code inside a blockquote")
> ```

---

## Lists

### Unordered Lists

- Item 1
- Item 2
  - Nested item 2a
  - Nested item 2b
    - Deep nested item
- Item 3

Alternate markers:

* Asterisk item
+ Plus item
- Dash item

### Ordered Lists

1. First item
2. Second item
   1. Sub-item 2.1
   2. Sub-item 2.2
3. Third item

### Start at a Specific Number

57. Fifty-seven
1. Next (auto-increments to 58)
1. Next (59)

### Mixed / Nested Lists

1. Ordered parent
   - Unordered child
   - Another child
     1. Ordered grandchild
     2. Another grandchild
2. Second parent

### List with Paragraphs

1. First item with a paragraph below.

   This paragraph belongs to item 1.

2. Second item with a paragraph.

   This paragraph belongs to item 2.

---

## Task Lists

- [x] Completed task
- [x] Another completed task
- [ ] Incomplete task
- [ ] Another incomplete task
  - [x] Sub-task (done)
  - [ ] Sub-task (pending)

---

## Links

### Inline Links

[GitHub](https://github.com)

[GitHub with title](https://github.com "Go to GitHub")

### Reference Links

[GitHub Home][github-link]

[Same link again][github-link]

[github-link]: https://github.com "GitHub Homepage"

### Autolinks

https://github.com

someone@example.com

### Relative Links

[Link to another file](./README.md)

[Link to a section](#headings)

### Image as a Link

[![GitHub Logo](https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png)](https://github.com)

---

## Images

### Inline Image

![Alt text for image](https://octodex.github.com/images/original.png)

### Image with Title

![Placeholder](https://octodex.github.com/images/hula_loop_octodex03.gif "This is the title text")

### Reference-Style Image

![Reference Image][sample-image]

[sample-image]: https://avatars.githubusercontent.com/u/9919?s=200&v=4

### Specifying Image Size (HTML)

<img src="https://avatars.githubusercontent.com/u/9919?s=400&v=4" width="200" height="200" alt="Sized image">

### Theme-Aware Images (Light/Dark Mode)

> [!NOTE]
> Theme-aware images work in **repository** markdown (e.g. READMEs), not in Gists.
> Two approaches exist:

**Approach 1 — URL fragment (repos only):**

```markdown
![Dark mode](https://example.com/dark-logo.png#gh-dark-mode-only)
![Light mode](https://example.com/light-logo.png#gh-light-mode-only)
```

**Approach 2 — `<picture>` element (repos only):**

```html
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="dark-logo.png">
  <source media="(prefers-color-scheme: light)" srcset="light-logo.png">
  <img alt="Logo" src="fallback-logo.png">
</picture>
```

---

## Code

### Inline Code

Use `git status` to check the working tree status.

### Escaping Backticks in Inline Code

``Use a `backtick` inside code``

### Fenced Code Blocks

```
No language specified — plain text.
```

### Syntax Highlighted Code Blocks

```python
def fibonacci(n: int) -> list[int]:
    """Generate Fibonacci sequence."""
    seq = [0, 1]
    for _ in range(2, n):
        seq.append(seq[-1] + seq[-2])
    return seq[:n]

print(fibonacci(10))
```

```javascript
const debounce = (fn, delay) => {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
};
```

```go
package main

import "fmt"

func main() {
    ch := make(chan string, 1)
    ch <- "Hello, Go!"
    fmt.Println(<-ch)
}
```

```rust
fn main() {
    let numbers: Vec<i32> = (1..=10).filter(|x| x % 2 == 0).collect();
    println!("{:?}", numbers);
}
```

```bash
#!/usr/bin/env bash
set -euo pipefail

for file in *.md; do
  echo "Processing: $file"
  wc -w "$file"
done
```

```sql
SELECT u.name, COUNT(o.id) AS order_count
FROM users u
LEFT JOIN orders o ON u.id = o.user_id
WHERE u.created_at >= '2025-01-01'
GROUP BY u.name
HAVING COUNT(o.id) > 5
ORDER BY order_count DESC;
```

```yaml
version: "3"
tasks:
  build:
    desc: Build the project
    cmds:
      - go build -o bin/app ./cmd/app
    sources:
      - ./**/*.go
    generates:
      - bin/app
```

```json
{
  "name": "gistdemo",
  "version": "1.0.0",
  "features": ["markdown", "mermaid", "math"],
  "config": {
    "theme": "dark",
    "lines": 120
  }
}
```

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Demo</title>
</head>
<body>
  <h1>Hello, World!</h1>
</body>
</html>
```

```css
:root {
  --primary: #909090;
}
.container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
}
```

```typescript
interface User {
  id: number;
  name: string;
  email: string;
}

async function fetchUser(id: number): Promise<User> {
  const res = await fetch(`/api/users/${id}`);
  return res.json();
}
```

```ruby
class Greeter
  def initialize(name)
    @name = name
  end

  def greet
    "Hello, #{@name}!"
  end
end

puts Greeter.new("World").greet
```

```dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci --production
COPY . .
RUN npm run build

FROM node:20-alpine
COPY --from=builder /app/dist /app
CMD ["node", "/app/index.js"]
```

```hcl
resource "aws_instance" "example" {
  ami           = "ami-0c55b159cbfafe1f0"
  instance_type = "t3.micro"

  tags = {
    Name = "demo-instance"
  }
}
```

---

## Tables

### Basic Table

| Name | Language | Stars |
|------|----------|-------|
| React | JavaScript | 220k |
| Vue | JavaScript | 207k |
| Svelte | JavaScript | 78k |

### Alignment

| Left Aligned | Center Aligned | Right Aligned |
|:-------------|:--------------:|--------------:|
| Left | Center | Right |
| Content | Content | Content |
| More | More | More |

### Table with Formatting

| Feature | Status | Notes |
|---------|--------|-------|
| **Bold** | ✅ Done | `inline code` works too |
| *Italic* | ⚠️ Partial | [Links work](https://github.com) |
| ~~Removed~~ | ❌ N/A | Images: ![x](https://github.com/github.png?size=16) |

---

## Horizontal Rules

Three or more of the following:

Hyphens:

---

Asterisks:

***

Underscores:

___

---

## Footnotes

Here is a sentence with a footnote.[^1]

Here is another one with a named footnote.[^note]

And one with a longer definition.[^long]

[^1]: This is the first footnote.
[^note]: This is the named footnote.
[^long]: This is a longer footnote with multiple paragraphs.

    Indent to include additional paragraphs in the footnote.

    ```python
    # Even code blocks work in footnotes
    print("Hello from a footnote!")
    ```

---

## Alerts / Admonitions

> [!NOTE]
> Useful information that users should know, even when skimming content.

> [!TIP]
> Helpful advice for doing things better or more easily.

> [!IMPORTANT]
> Key information users need to know to achieve their goal.

> [!WARNING]
> Urgent info that needs immediate user attention to avoid problems.

> [!CAUTION]
> Advises about risks or negative outcomes of certain actions.

---

## Collapsed Sections

<details>
<summary>Click to expand — Basic</summary>

This content is hidden by default.

- Item 1
- Item 2
- Item 3

</details>

<details>
<summary>Click to expand — With Code</summary>

```python
def hidden_function():
    return "You found me!"
```

</details>

<details>
<summary>Click to expand — Nested</summary>

Outer content.

<details>
<summary>Inner collapsed section</summary>

Inner content. **Nested collapsibles!**

</details>

</details>

<details open>
<summary>Open by default</summary>

This section is expanded when the page loads.

</details>

---

## Emoji

### Shortcodes

:rocket: :star: :tada: :heart: :fire: :sparkles: :bug: :memo: :white_check_mark: :x:

:warning: :information_source: :bulb: :question: :heavy_check_mark: :heavy_multiplication_x:

:octocat: :shipit:

### Unicode Emoji

🚀 ⭐ 🎉 ❤️ 🔥 ✨ 🐛 📝 ✅ ❌ ⚠️ ℹ️ 💡 ❓

---

## Math Expressions

### Inline Math

The quadratic formula is $x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$ and it solves $ax^2 + bx + c = 0$.

Einstein's famous equation: $E = mc^2$

### Block Math

$$
\int_{-\infty}^{\infty} e^{-x^2} \, dx = \sqrt{\pi}
$$

$$
\mathbf{A} = \begin{pmatrix}
a_{11} & a_{12} & \cdots & a_{1n} \\
a_{21} & a_{22} & \cdots & a_{2n} \\
\vdots & \vdots & \ddots & \vdots \\
a_{m1} & a_{m2} & \cdots & a_{mn}
\end{pmatrix}
$$

$$
\nabla \times \mathbf{E} = -\frac{\partial \mathbf{B}}{\partial t}
$$

$$
\sum_{n=1}^{\infty} \frac{1}{n^2} = \frac{\pi^2}{6}
$$

$$
f(x) = \begin{cases}
  x^2 & \text{if } x \geq 0 \\
  -x^2 & \text{if } x < 0
\end{cases}
$$

---

## Mermaid Diagrams

### Flowchart

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'primaryColor': '#909090', 'secondaryColor': '#808080', 'tertiaryColor': '#707070', 'primaryTextColor': '#000000', 'secondaryTextColor': '#000000', 'tertiaryTextColor': '#000000', 'noteTextColor': '#000000', 'lineColor': '#404040'}}}%%
flowchart TD
    A[Start] --> B{Decision}
    B -->|Yes| C[Do something]
    B -->|No| D[Do something else]
    C --> E[End]
    D --> E
```

### Sequence Diagram

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'primaryTextColor': '#000000', 'secondaryTextColor': '#000000', 'tertiaryTextColor': '#000000', 'noteTextColor': '#000000', 'lineColor': '#404040', 'actorLineColor': '#404040', 'signalColor': '#404040', 'actorBkg': '#808080', 'actorTextColor': '#000000', 'noteBkgColor': '#909090'}}}%%
sequenceDiagram
    participant Client
    participant Server
    participant Database

    Client->>Server: POST /api/users
    Server->>Database: INSERT INTO users
    Database-->>Server: OK (id: 42)
    Server-->>Client: 201 Created {id: 42}

    Note over Client,Server: Authentication flow
    Client->>Server: GET /api/users/42
    Server->>Server: Validate JWT
    Server->>Database: SELECT * FROM users WHERE id=42
    Database-->>Server: User record
    Server-->>Client: 200 OK {user data}
```

### Class Diagram

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'primaryColor': '#909090', 'secondaryColor': '#808080', 'tertiaryColor': '#707070', 'primaryTextColor': '#000000', 'secondaryTextColor': '#000000', 'tertiaryTextColor': '#000000', 'noteTextColor': '#000000', 'lineColor': '#404040'}}}%%
classDiagram
    class Animal {
        +String name
        +int age
        +makeSound() void
    }
    class Dog {
        +String breed
        +fetch() void
    }
    class Cat {
        +bool isIndoor
        +purr() void
    }
    Animal <|-- Dog
    Animal <|-- Cat
```

### State Diagram

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'primaryColor': '#909090', 'secondaryColor': '#808080', 'tertiaryColor': '#707070', 'primaryTextColor': '#000000', 'secondaryTextColor': '#000000', 'tertiaryTextColor': '#000000', 'noteTextColor': '#000000', 'lineColor': '#404040', 'stateLabelColor': '#000000', 'compositeBackground': '#a0a0a0'}}}%%
stateDiagram-v2
    [*] --> Idle
    Idle --> Processing : Submit
    Processing --> Success : Valid
    Processing --> Error : Invalid
    Error --> Idle : Retry
    Success --> [*]

    state Processing {
        [*] --> Validating
        Validating --> Saving
        Saving --> [*]
    }
```

### Entity Relationship Diagram

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'primaryColor': '#909090', 'secondaryColor': '#808080', 'tertiaryColor': '#707070', 'primaryTextColor': '#000000', 'secondaryTextColor': '#000000', 'tertiaryTextColor': '#000000', 'noteTextColor': '#000000', 'lineColor': '#404040'}}}%%
erDiagram
    USER ||--o{ ORDER : places
    USER {
        int id PK
        string name
        string email
    }
    ORDER ||--|{ LINE_ITEM : contains
    ORDER {
        int id PK
        int user_id FK
        date created_at
    }
    LINE_ITEM {
        int id PK
        int order_id FK
        int product_id FK
        int quantity
    }
    PRODUCT ||--o{ LINE_ITEM : "is in"
    PRODUCT {
        int id PK
        string name
        float price
    }
```

### Gantt Chart

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'primaryColor': '#909090', 'secondaryColor': '#808080', 'tertiaryColor': '#707070', 'primaryTextColor': '#000000', 'secondaryTextColor': '#000000', 'tertiaryTextColor': '#000000', 'noteTextColor': '#000000', 'lineColor': '#404040'}}}%%
gantt
    title Project Timeline
    dateFormat  YYYY-MM-DD
    section Planning
        Requirements   :done, req, 2025-01-01, 14d
        Design         :done, des, after req, 21d
    section Development
        Backend        :active, back, 2025-02-05, 30d
        Frontend       :front, after back, 25d
    section Testing
        Integration    :test, after front, 14d
        UAT            :uat, after test, 10d
    section Release
        Deployment     :deploy, after uat, 3d
```

### Pie Chart

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'primaryColor': '#909090', 'secondaryColor': '#808080', 'tertiaryColor': '#707070', 'primaryTextColor': '#000000', 'secondaryTextColor': '#000000', 'tertiaryTextColor': '#000000', 'noteTextColor': '#000000', 'lineColor': '#404040'}}}%%
pie title Language Distribution
    "JavaScript" : 40
    "Python" : 25
    "Go" : 15
    "Rust" : 10
    "Other" : 10
```

### Git Graph

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'primaryColor': '#909090', 'secondaryColor': '#808080', 'tertiaryColor': '#707070', 'primaryTextColor': '#000000', 'secondaryTextColor': '#000000', 'tertiaryTextColor': '#000000', 'noteTextColor': '#000000', 'lineColor': '#404040'}}}%%
gitGraph
    commit id: "Initial commit"
    commit id: "Add README"
    branch feature/auth
    commit id: "Add login"
    commit id: "Add signup"
    checkout main
    commit id: "Fix typo"
    merge feature/auth id: "Merge auth"
    branch feature/api
    commit id: "Add endpoints"
    checkout main
    merge feature/api id: "Merge API"
    commit id: "Release v1.0"
```

### Journey Diagram

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'primaryColor': '#909090', 'secondaryColor': '#808080', 'tertiaryColor': '#707070', 'primaryTextColor': '#000000', 'secondaryTextColor': '#000000', 'tertiaryTextColor': '#000000', 'noteTextColor': '#000000', 'lineColor': '#404040'}}}%%
journey
    title User Onboarding Experience
    section Sign Up
        Visit landing page: 5: User
        Click sign up: 4: User
        Fill in form: 3: User
        Verify email: 2: User
    section First Use
        Complete tutorial: 4: User
        Create first project: 5: User
        Invite team member: 3: User
```

### Mindmap

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'primaryColor': '#909090', 'secondaryColor': '#808080', 'tertiaryColor': '#707070', 'primaryTextColor': '#000000', 'secondaryTextColor': '#000000', 'tertiaryTextColor': '#000000', 'noteTextColor': '#000000', 'lineColor': '#404040'}}}%%
mindmap
  root((Project))
    Frontend
      React
      TypeScript
      Tailwind CSS
    Backend
      Go
      PostgreSQL
      Redis
    DevOps
      Docker
      Fly.io
      GitHub Actions
    Testing
      Unit Tests
      Integration
      E2E
```

### Timeline

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'primaryColor': '#909090', 'secondaryColor': '#808080', 'tertiaryColor': '#707070', 'primaryTextColor': '#000000', 'secondaryTextColor': '#000000', 'tertiaryTextColor': '#000000', 'noteTextColor': '#000000', 'lineColor': '#404040'}}}%%
timeline
    title Project Milestones
    2025-Q1 : Requirements gathering
            : Architecture design
    2025-Q2 : Core development
            : Alpha release
    2025-Q3 : Beta testing
            : Performance tuning
    2025-Q4 : Production release
            : Documentation
```

### Quadrant Chart

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'primaryColor': '#909090', 'secondaryColor': '#808080', 'tertiaryColor': '#707070', 'primaryTextColor': '#000000', 'secondaryTextColor': '#000000', 'tertiaryTextColor': '#000000', 'noteTextColor': '#000000', 'lineColor': '#404040'}}}%%
quadrantChart
    title Technology Evaluation
    x-axis Low Complexity --> High Complexity
    y-axis Low Impact --> High Impact
    quadrant-1 Invest
    quadrant-2 Plan
    quadrant-3 Delegate
    quadrant-4 Deprioritize
    React: [0.8, 0.9]
    Svelte: [0.4, 0.6]
    jQuery: [0.2, 0.2]
    WebAssembly: [0.9, 0.5]
    HTMX: [0.3, 0.7]
```

---

## GeoJSON / TopoJSON

### GeoJSON Map

```geojson
{
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [-122.4194, 37.7749]
      },
      "properties": {
        "name": "San Francisco",
        "marker-color": "#909090"
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [-73.9857, 40.7484]
      },
      "properties": {
        "name": "New York",
        "marker-color": "#808080"
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Polygon",
        "coordinates": [[
          [-105.0, 39.5],
          [-105.0, 40.0],
          [-104.5, 40.0],
          [-104.5, 39.5],
          [-105.0, 39.5]
        ]]
      },
      "properties": {
        "name": "Denver Area"
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "LineString",
        "coordinates": [
          [-122.4194, 37.7749],
          [-118.2437, 34.0522],
          [-112.0740, 33.4484],
          [-104.9903, 39.7392],
          [-87.6298, 41.8781],
          [-73.9857, 40.7484]
        ]
      },
      "properties": {
        "name": "Cross-country route"
      }
    }
  ]
}
```

### TopoJSON

```topojson
{
  "type": "Topology",
  "objects": {
    "example": {
      "type": "GeometryCollection",
      "geometries": [
        {
          "type": "Point",
          "coordinates": [0, 0],
          "properties": { "name": "Origin" }
        },
        {
          "type": "Polygon",
          "arcs": [[0]],
          "properties": { "name": "Example Area" }
        }
      ]
    }
  },
  "arcs": [
    [[0, 0], [9999, 0], [9999, 9999], [0, 9999], [0, 0]]
  ],
  "transform": {
    "scale": [0.00036, 0.00036],
    "translate": [-180, -89.99892]
  }
}
```

---

## STL 3D Models

```stl
solid cube
  facet normal 0 0 -1
    outer loop
      vertex 0 0 0
      vertex 1 0 0
      vertex 1 1 0
    endloop
  endfacet
  facet normal 0 0 -1
    outer loop
      vertex 0 0 0
      vertex 1 1 0
      vertex 0 1 0
    endloop
  endfacet
  facet normal 0 0 1
    outer loop
      vertex 0 0 1
      vertex 1 1 1
      vertex 1 0 1
    endloop
  endfacet
  facet normal 0 0 1
    outer loop
      vertex 0 0 1
      vertex 0 1 1
      vertex 1 1 1
    endloop
  endfacet
  facet normal 0 -1 0
    outer loop
      vertex 0 0 0
      vertex 1 0 1
      vertex 1 0 0
    endloop
  endfacet
  facet normal 0 -1 0
    outer loop
      vertex 0 0 0
      vertex 0 0 1
      vertex 1 0 1
    endloop
  endfacet
  facet normal 0 1 0
    outer loop
      vertex 0 1 0
      vertex 1 1 0
      vertex 1 1 1
    endloop
  endfacet
  facet normal 0 1 0
    outer loop
      vertex 0 1 0
      vertex 1 1 1
      vertex 0 1 1
    endloop
  endfacet
  facet normal -1 0 0
    outer loop
      vertex 0 0 0
      vertex 0 1 0
      vertex 0 1 1
    endloop
  endfacet
  facet normal -1 0 0
    outer loop
      vertex 0 0 0
      vertex 0 1 1
      vertex 0 0 1
    endloop
  endfacet
  facet normal 1 0 0
    outer loop
      vertex 1 0 0
      vertex 1 0 1
      vertex 1 1 1
    endloop
  endfacet
  facet normal 1 0 0
    outer loop
      vertex 1 0 0
      vertex 1 1 1
      vertex 1 1 0
    endloop
  endfacet
endsolid cube
```

---

## CSV Rendering

```csv
Name,Role,Language,Experience
Alice,Backend,Go,8 years
Bob,Frontend,TypeScript,5 years
Charlie,DevOps,Python,6 years
Diana,Fullstack,Rust,3 years
Eve,Data,SQL,10 years
```

---

## Keyboard Keys

Press <kbd>Cmd</kbd> + <kbd>Shift</kbd> + <kbd>P</kbd> to open the command palette.

Common shortcuts: <kbd>Ctrl</kbd> + <kbd>C</kbd>, <kbd>Ctrl</kbd> + <kbd>V</kbd>, <kbd>Ctrl</kbd> + <kbd>Z</kbd>

Navigate with <kbd>↑</kbd> <kbd>↓</kbd> <kbd>←</kbd> <kbd>→</kbd>

---

## Subscript & Superscript

H<sub>2</sub>O is water.

X<sup>2</sup> + Y<sup>2</sup> = Z<sup>2</sup>

The 4<sup>th</sup> element is beryllium (Be<sub>4</sub>).

CO<sub>2</sub> emissions measured in kg·m<sup>-2</sup>·s<sup>-1</sup>.

---

## Color Chips

GitHub renders hex colors in backticks as color chips:

`#909090` `#808080` `#707070` `#404040` `#000000` `#ffffff`

`#ff0000` `#00ff00` `#0000ff` `#ff6600` `#9900cc`

`rgb(144, 144, 144)` `hsl(0, 0%, 56%)`

---

## Diff Syntax Highlighting

```diff
  unchanged line
- removed line
+ added line
  another unchanged line
- old function name
+ new function name
```

```diff
--- a/config.yaml
+++ b/config.yaml
@@ -1,5 +1,5 @@
 server:
-  port: 8080
+  port: 3000
   host: localhost
-  debug: true
+  debug: false
   timeout: 30s
```

---

## Escaping Characters

Escaped characters: \* \_ \# \+ \- \. \! \[ \] \( \) \{ \} \` \| \~

Without escaping, *this* would be italic.

With escaping, \*this\* stays as literal asterisks.

---

## Raw HTML

### Centering Text

<div align="center">

**Centered bold text**

This paragraph is centered using a `div` with `align="center"`.

</div>

### Definition List

<dl>
  <dt>Markdown</dt>
  <dd>A lightweight markup language for formatting plain text.</dd>

  <dt>GFM</dt>
  <dd>GitHub Flavored Markdown — GitHub's dialect of Markdown.</dd>

  <dt>Mermaid</dt>
  <dd>A JavaScript-based diagramming tool that renders from text definitions.</dd>
</dl>

### Colored Text (via SVG workaround)

> **Note:** GitHub strips `<font>` and `style` attributes. The workaround is using
> a shield badge or an image:

![Static Badge](https://img.shields.io/badge/Status-Active-brightgreen)
![Static Badge](https://img.shields.io/badge/Version-1.0.0-blue)
![Static Badge](https://img.shields.io/badge/License-MIT-yellow)

### Line Breaks

Line one<br>
Line two<br>
Line three

---

## Anchor Links & Heading IDs

GitHub auto-generates heading IDs from the heading text:

- [Jump to Headings](#headings)
- [Jump to Mermaid Diagrams](#mermaid-diagrams)
- [Jump to Math Expressions](#math-expressions)

Custom anchors using HTML:

<a id="custom-anchor"></a>

[Jump to custom anchor](#custom-anchor)

---

## Autolinked References

In GitHub repos, these are auto-linked:

- Issues: #1, #42, #100
- Pull Requests: #123
- Commits: referenced by SHA (e.g., `a1b2c3d`)
- Cross-repo: `owner/repo#123`
- Users/Orgs: @octocat, @github

---

## Comments

You can add invisible comments in Markdown:

<!-- This is a comment and will not be rendered -->

[//]: # (This is also a comment using a reference-style link hack)

[comment]: <> (Another comment style)

The comments above exist in the source but are invisible when rendered.

---

## Badges

Badges are commonly used in README files:

![Build](https://img.shields.io/badge/build-passing-brightgreen)
![Coverage](https://img.shields.io/badge/coverage-95%25-green)
![License](https://img.shields.io/badge/license-MIT-blue)
![Go Version](https://img.shields.io/badge/go-1.22-00ADD8?logo=go&logoColor=white)
![Docker](https://img.shields.io/badge/docker-ready-2496ED?logo=docker&logoColor=white)

---

## Summary

This document demonstrates the full range of GitHub Markdown rendering capabilities including:

- ✅ Basic formatting (bold, italic, strikethrough, highlight)
- ✅ Headings (H1–H6, alternate syntax)
- ✅ Blockquotes (nested, with mixed content)
- ✅ Lists (ordered, unordered, nested, task lists)
- ✅ Links (inline, reference, autolinks, relative, image links)
- ✅ Images (inline, reference, sized, theme-aware)
- ✅ Code (inline, fenced, 15+ languages)
- ✅ Tables (basic, aligned, with formatting)
- ✅ Horizontal rules
- ✅ Footnotes (simple, named, multi-paragraph)
- ✅ Alerts (Note, Tip, Important, Warning, Caution)
- ✅ Collapsed sections (basic, nested, open-by-default)
- ✅ Emoji (shortcodes + unicode)
- ✅ Math (inline + block LaTeX)
- ✅ Mermaid (12 diagram types)
- ✅ GeoJSON / TopoJSON maps
- ✅ STL 3D model rendering
- ✅ CSV table rendering
- ✅ Keyboard keys
- ✅ Subscript & Superscript
- ✅ Color chips (hex, rgb, hsl)
- ✅ Diff syntax highlighting
- ✅ Escaping characters
- ✅ Raw HTML (centering, definition lists, line breaks)
- ✅ Anchor links & heading IDs
- ✅ Autolinked references (issues, PRs, commits, users)
- ✅ Comments (invisible)
- ✅ Badges (shields.io)
