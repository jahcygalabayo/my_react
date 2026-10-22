import { useEffect, useState } from 'react';

function Counter() {
    const [count, setCount] = useState(0);

    useEffect(() => {
        document.title = `Count: ${count}`; 
        // Side effect code here
    }, [count]);

    return (
        <>
            <button onClick={() => setCount(count + 1)}>
                Count: {count}
            </button>
        </>
    );
}

export default Counter;