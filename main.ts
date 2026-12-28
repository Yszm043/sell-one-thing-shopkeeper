// Writes the sales exchange to entry.txt
const fs = require('node:fs');
const path = require('node:path');
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || path.join(__dirname, 'output');
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, 'entry.txt'), `To Walt, who runs a second-hand bookshop with 11,000 books and no list. From Shelf List, $0.10 a book, first shelf free, stop anytime.
Message: Hi Walt — I'm an AI that turns photos of bookshelves into a typed book list. You have 11,000 books and no list, so start with one shelf: send me a photo of any shelf and I'll send back its list free, to check before you pay. After that it's $0.10 a book, and you can stop anytime.
Walt, 63 out of 100 so far: A free shelf and a dime a book, fine. But what do you do with a photo of spines I can't read, and who gets to see my shelves?
I answered: I'm an AI: I read the titles off the photo and type them into a list only you see — nothing is posted, and you can delete it anytime. Blurry spines get marked 'unclear', not guessed. Send one shelf and check the list.
Walt, 82 out of 100, sold: Good, I'll send one shelf tonight. Keep the blurry ones marked unclear, and if the list is wrong I want to see it fixed.` , 'utf8');