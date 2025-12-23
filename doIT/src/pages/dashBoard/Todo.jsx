import { useState , useRef, useEffect} from 'react'
import styles from './todo.module.css'


export const Todo = () => {

 
  const [todos, setTodos] = useState([]);
  const [taskName, setTaskName] = useState("");
  const [category, setCategory] = useState("");
  const [dueDate, setDueDate] = useState("")
  const [loading, setLoading] = useState(false);
  const [opLoadingId, setOpLoadingId] = useState(null); 
  const [error, setError] = useState("");
  const inputRef = useRef(null);


  useEffect(()=>{
    loadTodos();
  },[]);

  const loadTodos = async () => {
  setLoading(true);
  const response = await fetchTodos();
  setTodos(response || []);
  setLoading(false);
};

  
  const fetchTodos = async () => {
    const res = await fetch("http://localhost:8080/api/todo/todos", {
      method: 'GET',
      credentials: 'include',
    });
  
    return await res.json();
  };

  const handleAddTodo = async ()=>{
    if(!taskName) return alert ("Task name is required");

    setOpLoadingId("add");

    await fetch("http://localhost:8080/api/todo/todo", 
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          taskName,
          category,
          dueDate
        }),
        credentials: "include",
      }
    );

      setTaskName("");
      setCategory("");
      setDueDate("");

      setOpLoadingId(null);
      loadTodos();
  };

  const handleCompleteTodo = async (todoId)=>{
    setOpLoadingId(todoId);
    
    await fetch(`http://localhost:8080/api/todo/todo/${todoId}/complete`, 
      {
      method: "PUT",
      credentials: "include",
     }
    );
    
      setOpLoadingId(null);
      loadTodos();
  };

  const handleDelete = async (userId)=>{
    setOpLoadingId(userId);
    await fetch(`http://localhost:8080/api/todo/todo/${userId}`, 
      {
      method: "DELETE",
      credentials: "include",
      }
    );
    
      setOpLoadingId(null);
      loadTodos();
  }
    

  return (
    <div className={styles.todoContainer}> 
        <div className={styles.todoHeader}>ToDo List</div>
        <div className={styles.addTodoInput}>
          <input 
            ref={inputRef} 
            type="text" 
            placeholder='Add a new task...' 
            className={styles.taskInput}
            value={taskName}
            onChange={(e)=>setTaskName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleAddTodo();
            }}
          />
        </div>

            <div className={styles.extraInputs}>
                
              
              <input
                type="date"
                className={styles.dateInput}
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
              />
              <div className={styles.labelInput}>
                <label for="categories" className={styles.categoryList}></label>
              </div>
              <select name="categoryList" id="category">
                <option value="">Select a Category</option>
                <option value="Work">Work</option>
                <option value="Personal">Personal</option>
                <option value="Academics">Academics</option>
                <option value="Spiritual">Spiritual</option>
                <option value="Others">Others</option>
              </select>
            </div>
              <button 
                onClick={()=>{handleAddTodo()}} 
                className={styles.addBtn}
                disabled={opLoadingId === "add"}
                >
                  {opLoadingId === "add" ? "Adding..." : "Add"}
                </button>
        {error && <div className={styles.errorText}>{error}</div>}
        {loading ? (
        <div style={{ padding: 16 }}>Loading todos...</div>
        ) : (
          <ul className={styles.todoList}>
          {todos.length === 0 && <li className={styles.empty}>No tasks yet</li>}
          {todos.map((t) => (
            <li key={t.id} className={styles.todoItem}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <input
                  type="checkbox"
                  checked={!!t.completed}
                  onChange={() => handleCompleteTodo(t.id)}
                  disabled={opLoadingId === t.id}
                />
                <div>
                  <div
                    style={{
                      textDecoration: t.completed ? "line-through" : "none",
                      fontWeight: 600,
                    }}
                  >
                    {t.taskName}
                  </div>
                  <div style={{ fontSize: 12, color: "#555" }}>
                    {t.category ? `${t.category} • ` : ""}
                    {t.dueDate ? `due ${t.dueDate}` : ""}
                  </div>
                </div>
              </div>

              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <button
                  onClick={() => handleDelete(t.id)}
                  className={styles.deleteBtn}
                  disabled={opLoadingId === t.id}
                >
                  {opLoadingId === t.id ? "..." : "Delete"}
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
         
        

    </div>
  )
}
