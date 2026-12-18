import { X } from "lucide-react";



export default function Modal(){
    return (
        <div className="fixed inset-0 bg-black bg-opacity-20 z-100">
            <div className="bg-white min-w-96 p-8 rounded-xl shadow-md w-max absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <div className="border-b-2 flex justify-between items-center h-10">
                    <h2>Заголовок</h2>
                    <X/>
                </div>

            </div>
        </div>
    )
}