
function Count({count, setCount}) {


  return (
    <div className="Count-container">
        <h1>Count: {count}</h1>
        <button onClick={() => setCount(count + 1)}>Increase</button>
    </div>

  )
}

export default Count