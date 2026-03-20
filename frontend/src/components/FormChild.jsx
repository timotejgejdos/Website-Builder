

function FormChild({ label }) {
    return (
        <>
            <div className="form-item">
                <label htmlFor="" className="form-item__name">{label}</label>
                <input type="text" className="form-item__input" />
            </div>
        </>
    )
}

export default FormChild