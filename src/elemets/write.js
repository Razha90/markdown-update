import { useEffect, useRef, useState } from "react";
import autosize from "autosize";
import "../css/write.css";


const Write = ({text,setText}) => {
    const [isListing, setListing] = useState('');
    const textareaRef = useRef(null);

    const settingText = (v) => {
        setText(v.target.value);
    }

    useEffect(()=> {
        const counting = text.split(/\n/).length;
        let kmaui = '';
        for (let i = 0; i < counting; i++) {
            kmaui += `<li>${i}.</li>`;
        }
        setListing(kmaui);
    }, [text]);

    useEffect(() => {
      // Panggil autosize pada elemen textarea yang ingin Anda auto-expand
      if (textareaRef.current) {
        autosize(textareaRef.current);
      }
    }, []); 

    return <div className="write-wrapper">
        <div></div>
        <div className="write-form">
            <ul dangerouslySetInnerHTML={{__html: isListing}}/>
            <textarea className="write-layer" onChange={settingText} ref={textareaRef} placeholder="Tulis sesuatu..." value={text}/>

        </div>
    </div>;
}

export default Write;