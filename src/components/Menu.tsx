import Link from 'next/link'
import React from 'react'

export const Menu = () => {
  return (
    <menu className="w-70 mx-auto  text-center pt-10">
      <ul>
        <li>
          <Link
            href="/ssr-landing"
            className=" m-3 p-5 block w-full bg-slate-200 hover:bg-slate-400 rounded-2xl"
          >
           Landing Page (SSR)
          </Link>
        </li>
        <li>
          <Link
            href="/csr-passwords"
            className="m-3 p-5 block w-full bg-slate-200 hover:bg-slate-400 rounded-2xl"
          >
             Generador de contraseñas (CSR)
          </Link>
        </li>
           <li>
          <Link
            href="/dr-dynamic"
            className="m-3 p-5 block w-full bg-slate-200 hover:bg-slate-400 rounded-2xl"
          >
             DragonBall API (DR)
          </Link>
        </li>
      </ul>
    </menu>
  );
};

