import { Document } from "../models/Document";

export class DocumentPrototype {
  private prototypes: { [key: string]: Document } = {};

  register(key: string, doc: Document): void {
    this.prototypes[key] = doc;
  }

 clone(key: string): Document {
  const prototype = this.prototypes[key];
  if (!prototype) {
    throw new Error(`try again `);
  }
  return prototype.clone();
}

} 

