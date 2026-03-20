import { formChildren } from "../builder/formChildren"
import FormChild from "./FormChild"

function Form() {
    return (
        <>
            <form className="build-website__form">
                {
                    formChildren.map(child => (
                        <FormChild key={child.id} label={child.name}/>
                    ))
                }
            </form>
        </>
    )
}

export default Form