export class Document {
  title: string;
  content: string;
  author: string;

  constructor(title: string, content: string, author: string) {
    this.title = title;
    this.content = content;
    this.author = author;
  }
  clone(): Document {
    return new Document(this.title, this.content, this.author);
  }
  print(): void {
    console.log(
      `title ${this.title}, by ${this.author}, content ${this.content}`
    );
  }
}
