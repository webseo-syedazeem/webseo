import { ObjectId, type WithId } from "mongodb";

import { getMongoDb } from "@/lib/mongodb";

export const leadStatuses = ["new", "contacted", "closed"] as const;
export type LeadStatus = (typeof leadStatuses)[number];

export type Lead = {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  budget: string;
  message: string;
  source: string;
  status: LeadStatus;
  createdAt: string;
};

export type LeadInput = Omit<Lead, "id" | "status" | "createdAt">;

type LeadDocument = Omit<Lead, "id" | "createdAt"> & { createdAt: Date };

function toLead(doc: WithId<LeadDocument>): Lead {
  return {
    id: doc._id.toHexString(),
    name: doc.name,
    email: doc.email,
    phone: doc.phone ?? "",
    company: doc.company ?? "",
    service: doc.service ?? "",
    budget: doc.budget ?? "",
    message: doc.message,
    source: doc.source ?? "",
    status: doc.status,
    createdAt: doc.createdAt.toISOString(),
  };
}

async function collection() {
  const db = await getMongoDb();
  return db.collection<LeadDocument>("leads");
}

export async function createLead(input: LeadInput) {
  await (await collection()).insertOne({ ...input, status: "new", createdAt: new Date() });
}

export async function listLeads(status?: LeadStatus) {
  const docs = await (await collection())
    .find(status ? { status } : {})
    .sort({ createdAt: -1 })
    .limit(500)
    .toArray();
  return docs.map(toLead);
}

export async function setLeadStatus(id: string, status: LeadStatus) {
  if (!ObjectId.isValid(id)) return;
  await (await collection()).updateOne({ _id: new ObjectId(id) }, { $set: { status } });
}

export async function deleteLead(id: string) {
  if (!ObjectId.isValid(id)) return;
  await (await collection()).deleteOne({ _id: new ObjectId(id) });
}

export async function countLeads(status?: LeadStatus) {
  return (await collection()).countDocuments(status ? { status } : {});
}
