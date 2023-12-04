import { defineStore } from 'pinia';
import { File } from '../interfaces/files';

export const useFileStore = defineStore('files', () => {
  const manuals = ref<File[]>();
  const documents = ref<File[]>();
  const respaldos = ref<File[]>();
  const presentations = ref<File[]>();
  const plans = ref<File[]>();
  const certifications = ref<File[]>();
  const files = ref<File[]>();
  const traceability = ref<File[]>();
  const OT = ref<File[]>();

  return {
    manuals,
    documents,
    respaldos,
    presentations,
    plans,
    certifications,
    files,
    traceability,
    OT,

    setManuals(manual: File[]) {
      manuals.value = manual;
    },

    setDocuments(document: File[]) {
      documents.value = document;
    },

    setRespaldos(respaldo: File[]) {
      respaldos.value = respaldo;
    },

    setPresentations(presentation: File[]) {
      presentations.value = presentation;
    },

    setPlans(plan: File[]) {
      plans.value = plan;
    },

    setCertifications(certification: File[]) {
      certifications.value = certification;
    },

    setFiles(file: File[]) {
      files.value = file;
    },

    setTraceability(newTraceability: File[]) {
      traceability.value = newTraceability;
    },

    setOT(newOT: File[]) {
      OT.value = newOT;
    },
  };
});
