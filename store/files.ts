import { defineStore } from 'pinia';
import { File } from '../interfaces/files';

export const useFileStore = defineStore('files', () => {
  const manuals = ref<File[]>();
  const documents = ref<File[]>();
  const respaldos = ref<File[]>();
  const plans = ref<File[]>();
  const certifications = ref<File[]>();
  const files = ref<File[]>();

  return {
    manuals,
    documents,
    respaldos,
    plans,
    certifications,
    files,

    setManuals(manual: File[]) {
      manuals.value = manual;
    },

    setDocuments(document: File[]) {
      documents.value = document;
    },

    setRespaldos(respaldo: File[]) {
      respaldos.value = respaldo;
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
  };
});
