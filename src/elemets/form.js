import Markdown from "./markdown";
import Write from "./write";
import "../css/form.css";
import { useState } from "react";

const Form = ({text , setText}) => {

    return <div className="form-wrapper">
        <div className="form-navigation">
           <div className="form-navigation-child">
                <div>H</div>
                <div>B</div>
           </div>
           <div className="form-navigation-child">
                <div>O</div>
           </div>
        </div>
        <div className="form-isform">
            <Write setText={setText} text={text}/>
            <Markdown text={text}/>
        </div>
    </div>;

}

export default Form;