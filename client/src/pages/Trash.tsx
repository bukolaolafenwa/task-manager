import { useEffect, useState } from "react";
import {
  getTrashedTasks,
  restoreTask,
} from "../services/taskService";
import Navbar from "../components/Navbar";
import type { Task } from "../types/task";
import { emptyTrash } from "../services/taskService";
import bin from "../assets/bin.svg"

const Trash = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] =
    useState(true);

  const [restoringId, setRestoringId] =
  useState<string | null>(null);

  const [emptyingTrash, setEmptyingTrash] =
  useState(false);

  const fetchTrash = async () => {
    try {
      const response =
        await getTrashedTasks();

      setTasks(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
  let ignore = false;

  getTrashedTasks()
    .then((response) => {
      if (!ignore) {
        setTasks(response.data);
      }
    })
    .catch((error) => {
      console.error("Error fetching trashed tasks:", error);
    })
    .finally(() => {
      if (!ignore) {
        setLoading(false);
      }
    });

  return () => {
    ignore = true;
  };
}, []);

  const handleRestore = async (
    id: string
  ) => {

    try {
      setRestoringId(id);
      await restoreTask(id);

      fetchTrash();
    } catch (error) {
      console.error(error);
    } finally {
      setRestoringId(null);
    }
  };


const handleEmptyTrash = async () => {
  const confirmDelete = window.confirm(
  "This action will permanently delete all tasks in your trash and cannot be undone.\n\nDo you want to continue?"
);

  if (!confirmDelete) return;

  try {
    setEmptyingTrash(true);

    await emptyTrash();

    fetchTrash();

  } catch (error) {
    console.error(error);
    alert("Failed to empty trash.");
  } finally {
    setEmptyingTrash(false);
  }
};

 return (
  <section className="min-h-screen bg-[#FAF9FC]">
    <Navbar />

    <main className="w-full py-16 md:py-24 flex flex-col items-center justify-center">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-4 sm:px-8 md:gap-24 lg:px-10">
        {/* <h1 className="text-start text-[20px] md:text-[46px] leading-none font-semibold text-[#292929]">
          Trash
        </h1>

        {tasks.length > 0 && (
  <div className="mt-6">
    <button
      onClick={handleEmptyTrash}
      disabled={emptyingTrash}
      className="rounded-md bg-red-600 px-6 py-3 font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-70"
    >
      {emptyingTrash
        ? "Emptying..."
        : "Empty Trash"}
    </button>
  </div>
)} */}

<div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">

  <h1 className="text-[20px] font-semibold leading-none text-[#292929] md:text-[46px]">
    Trash
  </h1>

  {tasks.length > 0 && (
    <button
      onClick={handleEmptyTrash}
      disabled={emptyingTrash}
      className="
        rounded-md
        bg-red-600
        px-6
        py-3
        font-semibold
        text-white
        transition
        hover:-translate-y-1
        hover:bg-red-700
        md:px-8
        md:py-4
        md:text-lg
        disabled:cursor-not-allowed
        disabled:opacity-70
      "
    >
      {emptyingTrash
        ? "Emptying..."
        : "Empty Trash"}
    </button>
  )}

</div>

        {loading ? (
          <p className="text-center text-lg text-gray-500">
            Loading...
          </p>
        ) : tasks.length === 0 ? (
        //   <div className="rounded-xl border border-gray-200 bg-white p-10 text-center shadow-sm">
        //     <p className="text-lg text-gray-500">
        //       No trashed tasks found.
        //     </p>
        //   </div>

    <div className="rounded-xl border border-dashed border-gray-300 bg-white px-8 py-24 text-center shadow-sm">

  <div className="mb-6 text-6xl">
    <img src={bin} alt="Bin" className="h-16 w-16 mx-auto" />
  </div>

  <h2 className="text-3xl font-semibold text-[#292929]">
    Your trash is empty
  </h2>

  <p className="mt-4 text-lg text-gray-500">
    Deleted tasks will appear here until they are permanently removed.
  </p>

</div>
        ) : (
          <div className="flex w-full flex-col gap-6 md:gap-8">
            {tasks.map((task) => (
              <article
                key={task._id}
                className="flex w-full flex-col gap-6 rounded-sm border border-gray-300 bg-white p-6 shadow-sm sm:p-8 md:min-h-[250px] md:gap-10 md:p-12"
              >
                <h2 className="text-2xl font-semibold text-[#292929] md:text-3xl">
                  {task.title}
                </h2>

                <p className="mt-4 text-base leading-relaxed text-gray-500 md:text-xl">
                  {task.description}
                </p>

               
<div className="mt-8">
  <button
    type="button"
    onClick={() =>
      handleRestore(task._id)
    }
    disabled={
      restoringId === task._id
    }
    className={`
      rounded-md
      px-6
      py-3
      md:px-8
      md:py-4
      md:text-lg
      font-semibold
      transition
      cursor-pointer
      ${
        restoringId === task._id
          ? "cursor-not-allowed bg-green-500 opacity-60 text-white"
          : "bg-green-500 text-white hover:bg-purple-500 hover:-translate-y-1 md:hover:scale-105"
      }
    `}
  >
    {restoringId === task._id
      ? "Restoring..."
      : "Restore Task"}
  </button>
</div>

              </article>
            ))}
          </div>
        )}

  {/* BACK TO TOP */}
      <div className="text-center">
        <a
          href="#top"
          className="text-[#974FD0] underline text-base md:text-lg"
        >
          Back To Top
        </a>
      </div>

      </div>
    </main>
  </section>
);
};

export default Trash;