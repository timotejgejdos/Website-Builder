import { formChildren } from "../builder/formChildren"
import FormChild from "./FormChild"

function Form() {
    return (
        <>
            <form className="build-website__form">
                {/* {
                    formChildren.map(child => (
                        <FormChild key={child.id} label={child.name}/>
                    ))
                } */}
                <div className="form-section">
                    <h3 className="form-section__title">Basic info</h3>
                    <hr />
                    <table className="form-table">
                        <tbody>
                            
                                <FormChild label='Name of your website'/>
                                <FormChild label='Describe your website in one sentence'/>
                            
                            
                                <FormChild label="Website slogan" />
                                <FormChild label="Author name" />
                            
                            
                                <FormChild label="Website language (e.g. en, sk)" />
                                <FormChild label="Keywords (comma separated)" />
                            
                        </tbody>
                    </table>
                </div>
                <button type="submit">Generate</button>
            </form>
        </>
    )
}

export default Form