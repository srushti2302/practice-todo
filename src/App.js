import { useState } from 'react';
import './App.css';
import deleteIcon from './x.svg';
// import editIcon from './pencil.svg';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPencil } from '@fortawesome/free-solid-svg-icons'


function App() {
  const [input, setInput] = useState('');
  const [list, setList] = useState([]);
  const [uid, setUid] = useState();
  const [update, setUpdate] = useState(false);
  const[Category,setCategory] = useState();



  const handleInput = (e) =>{
    setInput(e.target.value);
  }

  const handleTask = () => {
    setList([...list, input]);
    setInput('');
  }

  const handleUpdate = () => {
    list.splice(uid, 1 ,input)
    setInput('');
    setUpdate(false); 
  }

  const handleDelete  = (i) => {
    const fliterList = list.filter((elm) => elm !== list[i])
    setList(fliterList);
  }

  const handleEdit = (i) => {
    const fliterList = list.filter((elm) => elm === list[i])
    setInput(fliterList[0]);
    setUid(i)
    setUpdate(true)
  }

  return (
    <div className="App">
      <div className="container">
      <h2>TODO</h2>
        <div className="input-box">
          <input style={{height:'30px', width:'300px', borderRadius:'30px', boxShadow:'none'}} type='text' value={input} onChange={(e) => handleInput(e)} placeholder='   Add todo'/> {update ? <button  style={{height:'40px', width:'80px', borderRadius:'30px', boxShadow:'none'}} onClick={handleUpdate}>Update</button> :
          <button  style={{height:'40px', width:'80px', borderRadius:'30px', boxShadow:'none'}} onClick={handleTask}>Add Task</button>}

          <div className="filters">
                  <label>Filter</label>
                  <select onChange={(e) => setCategory(e.target.value)}>
                    <option value="All">All</option>
                    <option value="Work">Work</option>
                    <option value="Personal">Personal</option>
                    <option value="Urgent">Urgent</option>
                  </select>
          </div>
        </div>

        <div className='list'>
          <ul>
            {list.map((item, i) => <li  key={i}>{item}<img src={deleteIcon} className='dli-icon' alt='delete' onClick={()=>handleDelete(i)}/> 
            <FontAwesomeIcon icon={faPencil} onClick={()=>handleEdit(i)} className='edit-icon'/></li>)}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default App;
