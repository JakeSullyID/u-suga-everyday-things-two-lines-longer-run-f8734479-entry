/**
 * This TypeScript program is designed for Node 22 to output our rain analogy entry text.
 * It checks for the output directory in process.env.MAKEFUN_OUTPUT_DIR or falls back to /output, creating it if needed.
 */
import * as fs from 'fs';
import * as path from 'path';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
// The entry text holds two lines about rain: the first paints the sky as a giant watering can, while the second honestly notes that no one is holding it.
const entryText = 
  "Rain is the sky tipping a giant watering can over the whole town, splashing roofs, streets and puddles all at once.\n" +
  "The can shows how water falls everywhere in drops, but it leaves out that nobody holds the can — cold air just cannot carry the water anymore.\n";

// Ensure the output folder exists before saving the finished text there.
try {
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }
  fs.writeFileSync(path.join(outputDir, 'entry.txt'), entryText, 'utf-8');
} catch (err) {
  console.error('Error writing entry.txt:', err);
  process.exit(1);
}
