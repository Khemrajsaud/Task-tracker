const STORAGE_KEY = "tasks";

const delay = (ms = 500) => new Promise(res => setTimeout(res, ms));

export const getTasks = async () => {
  await delay();
  return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
};

export const saveTasks = async (tasks) => {
  await delay();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
};
