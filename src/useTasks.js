import { useEffect, useState } from "react";
import {
  collection,
  query,
  where,
  onSnapshot,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  serverTimestamp
} from "firebase/firestore";

import { db } from "./firebase";

export function useTasks(user) {
  const [tasks, setTasks] = useState([]);
  const [loadingTasks, setLoadingTasks] = useState(true);

  useEffect(() => {
    if (!user) {
      setTasks([]);
      setLoadingTasks(false);
      return;
    }

    const q = query(
      collection(db, "tasks"),
      where("userId", "==", user.uid)
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        setTasks(
          snapshot.docs.map((item) => ({
            id: item.id,
            ...item.data()
          }))
        );
        setLoadingTasks(false);
      },
      (error) => {
        console.error("Task loading error:", error);
        setLoadingTasks(false);
      }
    );

    return unsubscribe;
  }, [user]);

  async function addTask(title, priority) {
    await addDoc(collection(db, "tasks"), {
      title,
      priority,
      completed: false,
      userId: user.uid,
      createdAt: serverTimestamp()
    });
  }

  async function updateTask(id, title, priority) {
    await updateDoc(doc(db, "tasks", id), {
      title,
      priority
    });
  }

  async function toggleTask(id, completed) {
    await updateDoc(doc(db, "tasks", id), {
      completed: !completed
    });
  }

  async function deleteTask(id) {
    await deleteDoc(doc(db, "tasks", id));
  }

  return {
    tasks,
    loadingTasks,
    addTask,
    updateTask,
    toggleTask,
    deleteTask
  };
}