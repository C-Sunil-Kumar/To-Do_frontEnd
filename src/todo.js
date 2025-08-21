import { useEffect, useState } from 'react';

export default function Todo() {

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [todos, setTodos] = useState([]);
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');
    const apiUrl = "http://localhost:8000";

    //edit state
    const [editId, setEditId] = useState(-1);
    const [editTitle, setEditTitle] = useState("");
    const [editDescription, setEditDescription] = useState("");

    const handleSubmit = () => {

        setError('');

        if (title.trim() !== '' && description.trim() !== '') {

            fetch(apiUrl + "/todo", {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ title, description })
            }).then((res) => {
                if (res.ok) {
                    //add items to the list    
                    setTodos([...todos, { title, description }]);
                    setMessage('Item added successfully');
                    setTimeout(() => {
                        setMessage('');
                    }, 2000);

                } else {
                    setError('unabe to add item');
                }
            }).catch(() => {
                setError('unabe to add item');
            })

        }
    };


    const handleUpdate = (item) => {
        setError('');

        if (editTitle.trim() !== '' && editDescription.trim() !== '') {

            fetch(apiUrl + "/todo/" + editId, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ title: editTitle, description: editDescription })
            }).then((res) => {
                if (res.ok) {
                    //update items to the list    

                    const updatedTodods = todos.map((item) => {
                        if (item._id === editId) {
                            item.title = editTitle;
                            item.description = editDescription;
                        }
                        return item;
                    })

                    setTodos(updatedTodods);
                    setMessage('Item updated successfully');
                    setTimeout(() => {
                        setMessage('');
                    }, 2000);

                    setEditId(-1);

                } else {
                    setError('unabe to update item else');
                }
            }).catch(() => {
                setError('unabe to update item');
            })

        }
    };

    const handleEdit = (item) => {
        setEditId(item._id);
        setEditTitle(item.title);
        setEditDescription(item.description);
    };
    const handleEditCancel = () => {
        setEditId(-1);
    }

    const handleDelete = (id) => {
        if (window.confirm('are you sure you want to delete this item?')) {
            fetch(apiUrl + "/todo/" + id, {
                method: 'DELETE',
            }).then((res) => {
                    const updatedTodods = todos.filter((item) => {
                       return item._id !== id
                    })
                    setTodos(updatedTodods);

            })
        }
    }


    useEffect(() => {
        getItems();
    }, [])


    const getItems = () => {
        fetch(apiUrl + "/todo")
            .then((res) => {
                return res.json();
            }).then((res) => {
                setTodos(res)
            })
    }

    return (
        <>
            <div className="row p-3 bg-success text-light sticky-top">
                <h1> TO-DO</h1>
            </div>
            <div className="container mt-1">
                <div className="row">
                    <h3>Add Item</h3>
                    {message && <p className="text-success">{message} </p>}
                    <form className="form-group d-flex gap-2">
                        <input placeholder="To-Do topic" onChange={(e) => setTitle(e.target.value)} value={title} className="form-control" type="text" />
                        <input placeholder="To-Do Description" onChange={(e) => setDescription(e.target.value)} value={description} className="form-control" type="text" />
                        <button className="btn btn-dark" onClick={handleSubmit}>Add</button>
                    </form >
                    {error && <p className='text-danger'> {error}</p>}
                </div>
            </div>
            <div className="container mt-1">
                <h3>To-Do Tasks</h3>
                <ul className='list-group' >
                    {
                        todos.map((item) => {
                            return <li className='list-group-item bg-info d-flex justify-content-between align-items-center my-1'>
                                <div className='d-flex flex-column align-items-start me-2'>
                                    {
                                        editId == -1 || editId !== item._id ? <>
                                            <span className='fw-bold'>{item.title}</span>
                                            <span>{item.description}</span> </> : <>
                                            <form className="form-group d-flex gap-2">
                                                <input placeholder="Title" onChange={(e) => setEditTitle(e.target.value)} value={editTitle} className="form-control" type="text" />
                                                <input placeholder="description" onChange={(e) => setEditDescription(e.target.value)} value={editDescription} className="form-control" type="text" />

                                            </form >
                                        </>
                                    }

                                </div>
                                <div className='d-flex gap-2'>

                                    {
                                        editId == -1 || editId !== item._id ? <>
                                            <button className='btn btn-warning' onClick={() => handleEdit(item)}>Edit</button>
                                            <button className='btn btn-danger' onClick={() => handleDelete(item._id)}>Delete</button></> : <>
                                            <button className='btn btn-warning' onClick={() => handleUpdate(item)}>Update</button>
                                            <button className='btn btn-danger' onClick={handleEditCancel}>Cancel</button>

                                        </>
                                    }

                                </div>
                            </li>

                        })
                    }

                </ul>
            </div>
        </>
    )

};
