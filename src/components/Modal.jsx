import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { v4 } from "uuid"

const Modal = ({ closeModal, addNoteOrChangeHandler, isEdit, currentNote }) => {
    
    let [title, setTitle] = useState(currentNote?.title ?? '')
    let [text, setText] = useState(currentNote?.text ?? '')
    const { t } = useTranslation() 
    
    
    const addNoteOrChange = () => {
        
        title = title.trim()
        text = text.trim()
        if(title.length > 0 && text.length > 0 && title.length < 61 && text.length < 61 ) {
            const note = {
                id: currentNote ? currentNote?.id :  v4(),
                title: title,
                text: text,
                date: currentNote ? currentNote?.date : new Date().toLocaleDateString(),
                edited: currentNote ? true : false
            }
            addNoteOrChangeHandler(note)
            closeModal()
        }else {
            alert(t("alert"))
        }
        
    }
    
  return (
    <>

        <div className="modal" onClick={() => closeModal()}>
            <div className="modal__box" onClick={(event) => event.stopPropagation()}>
                <h2 className="modal__box-title">
                    {isEdit ? t("editNote") : t("addNote")}
                </h2>
                <div className="modal__box-fields">
                    <div className="modal__box-field">
                        <input 
                            placeholder="Title" 
                            type="text" 
                            className="modal__box-field-input"
                            value={title}
                            onChange={(event) => setTitle(event.target.value)}
                        />
                        <span className="modal__box-field-span">Title</span>
                    </div>
                    <div className="modal__box-field">
                        <input 
                            placeholder="Text" 
                            type="text" 
                            className="modal__box-field-input" 
                            value={text}
                            onChange={(event) => setText(event.target.value)}
                        />
                        <span className="modal__box-field-span">Text</span>
                    </div>
                </div>
                <div className="modal__box-buttons">
                    <button 
                        className="modal__box-button color2" 
                        onClick={() => closeModal()}
                    >
                        {t("cancel")}
                    </button>
                    <button 
                        className="modal__box-button color"
                        onClick={() => addNoteOrChange()}
                    >
                        {isEdit ? t("edit") : t("add")}
                    </button>
                </div>
            </div>
        </div>

    </>
  )
}

export default Modal