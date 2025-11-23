# Text Analyzer React App

A React.js web application that analyzes text input and provides statistics like word count, character count, sentence count, paragraph count, most frequent word, and longest word.

---

## Features

* Real-time text analysis.
* Word, character (with/without spaces), sentence, and paragraph counts.
* Detects the most frequent word.
* Finds the longest word.
* Simple and responsive UI.
* Clear and analyze buttons for user convenience.

**Potential Extra Features:**

* Stop word filtering.
* Average word and sentence length calculation.
* Special pattern detection (emails, URLs, numbers).

---

## Installation

1. Clone the repository:

```bash
git clone <your-repo-url>
cd text-analyzer
```

2. Install dependencies:

```bash
npm install
```

---

## Running the App

Start the development server:

```bash
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser (default Vite port).

---

## Usage

1. Paste or type text into the textarea.
2. Click **Analyze** to see text statistics.
3. Click **Clear** to reset the input and stats.

---

## Testing the Analyzer

You can test the `analyzeText` function using Jest:

```bash
npm install --save-dev jest
```

Example test file `analyzeText.test.js`:

```javascript
import analyzeText from './utils/analyzer.js';

describe('analyzeText', () => {
  it('should analyze a sample text correctly', () => {
    const text = "Hello world! Hello, React.";
    const result = analyzeText(text);

    expect(result.wordCount).toBe(4);
    expect(result.mostFrequent.word).toBe("hello");
    expect(result.longestWord).toBe("React");
  });
});
```

Run tests:

```bash
npm test
```

---

## Docker Setup

You can run this app in a Docker container.

### Dockerfile

```dockerfile
# Use official Node.js image for building
FROM node:20-alpine AS build

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy project files
COPY . .

# Build React app
RUN npm run build

# Use Nginx to serve the production build
FROM nginx:alpine

# Copy build output to Nginx html folder
COPY --from=build /app/dist /usr/share/nginx/html

# Expose port 80
EXPOSE 80

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]
```

---

### Build and Run Docker Container

1. Build the image:

```bash
docker build -t text-analyzer-react .
```

2. Run the container:

```bash
docker run -p 8080:80 text-analyzer-react
```

Then open [http://localhost:8080](http://localhost:8080) to access the app.

---

## Contribution

Contributions are welcome!

* Add stop word filtering.
* Add special pattern detection (emails, URLs, numbers).
* Improve UI/UX with more stats panels or charts.

---

## License

MIT License
