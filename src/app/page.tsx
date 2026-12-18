"use client";

import Modal from "@/components/ui/Modal";
import { Search } from "lucide-react";


export default function Home(){
  
  return (
    <section className="mx-[15vw] mt-12">
      <header className="flex gap-3">
        <div className="relative w-96 h-10">
          <input type="text" className="w-full border-2 rounded-lg py-1.5 absolute h-full pl-10"/>
          <Search className="absolute top-1/2 left-2 -translate-y-1/2"/>
        </div>
        <button className="bg-indigo-400 text-white px-8 rounded-lg">Создать</button>
      </header>

      <Modal/>
    </section>
  )
}