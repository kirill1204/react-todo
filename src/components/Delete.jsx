import React from 'react'
import { useTranslation } from 'react-i18next'

const Delete = ({ currentNote, deleteNoteHandler, setIsDelete }) => {

    const { t } = useTranslation()

  return (
    <>
    <div className="delete">
        <div className="delete__box">
            <h2 className="delete__box-title">{t("deleteNoteText")}</h2>
            <p className="delete__box-note-title">{currentNote.title}</p>
            <div className="delete__box-buttons">

            <button className="delete__box-buttons-button color2" 
            onClick={() => {
                deleteNoteHandler(currentNote.id)
                setIsDelete(false)
                setTimeout(() => {
                    alert(t("deleted"))
                }, 500);
            }}
            >
                {t("delete")}
            </button>

            <button className="delete__box-buttons-button color" onClick={() => setIsDelete(false)}>{t("cancel")}</button>
            </div>

        </div>
    </div>
    </>
  )
}

export default Delete