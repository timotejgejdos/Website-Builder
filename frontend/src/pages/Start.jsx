import Sidebar from "../components/Sidebar"
import Content from '../components/Content'

function Start() {
    return (
        <>
            <div className="dashboard">
                <Sidebar/>
                <Content/>
            </div>
        </>
    )
}

export default Start