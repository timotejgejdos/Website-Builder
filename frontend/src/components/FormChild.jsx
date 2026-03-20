

function FormChild({ label }) {
    return (
        <>
            <tr className="form-child">
                <td className="field-label">
                    <label className="form-item__name">{label}</label>
                </td>
                <td className="field-input">
                    <input type="text" className="form-item__input" />
                </td>
            </tr>
        </>
    )
}

export default FormChild