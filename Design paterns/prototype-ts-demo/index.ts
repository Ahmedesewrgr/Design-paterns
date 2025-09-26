import { Document } from "./src/models/Document";
import { DocumentPrototype } from "./src/prototypes/DocumentPrototype";

const prototypeManager = new DocumentPrototype();

const baseDoc = new Document("... design paterns", " example  ", " done"   );
prototypeManager.register("contract", baseDoc);

const doc1 = prototypeManager.clone("contract");
doc1.author = "mo";
doc1.title = "ahmed ";

doc1.print();
