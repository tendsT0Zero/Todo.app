import { useState } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState([
    {
      id: 1,
      title: "",
      details: "",
      showDetails: false,
      completed: false,
      remove: false,
    },
  ]);
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");

  const changeShowDetails = (id) => {
    task.map((item) => {
      item.id === id ? (item.showDetails = !item.showDetails) : item;
      setTask([...task]);
    });
  };
  const changeCompletionStatus = (id) => {
    task.map((item) => {
      item.id === id ? (item.completed = !item.completed) : item;
      setTask([...task]);
    });
  };
  const changeRemovalStatus = (id) => {
    setTask(task.filter((item) => item.id !== id));
  };
  return (
    <div className="container">
      <div className="header">
        <h1>To-Do App.</h1>
      </div>
      <div className="input-container">
        <div className="input-group">
          <input
            type="text"
            placeholder="Enter task title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="title-field"
          />
          <input
            type="textarea"
            placeholder="Add some details..."
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            rows={5}
            className="details-field"
          />
        </div>
        <button
          className="add-btn"
          onClick={() => {
            if (title != "") {
              setTask([
                ...task,
                {
                  id: task.length + 1,
                  title: title,
                  details: details,
                  showDetails: false,
                  completed: false,
                  remove: false,
                },
              ]);
            }
            setTitle("");
            setDetails("");
          }}
        >
          Add Task
        </button>
      </div>

      {task.length > 0 && (
        <div className="accordion">
          {task.map((item) => (
            <div className="accordion-item" key={item.id}>
              <h3
                className={
                  item.completed ? "task-completed" : "accordion-title"
                }
                onClick={() => changeShowDetails(item.id)}
              >
                {item.title}
              </h3>
              {item.showDetails && (
                <div className="accordion-details">
                  <p className={item.completed ? "task-completed" : ""}>
                    {item.details}
                  </p>
                  <div className="btn-action">
                    <button
                      className="btn-complete"
                      onClick={() => changeCompletionStatus(item.id)}
                    >
                      Completed
                    </button>
                    <button
                      className="btn-remove"
                      onClick={() => changeRemovalStatus(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
