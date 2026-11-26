

function Button({count, handleBtnClick}) {
    
    return (
        <>
            <button
                type="button"
                className="counter"
                onClick={handleBtnClick}
            >
                Count is {count}
            </button>
        </>
    );
}

export default Button