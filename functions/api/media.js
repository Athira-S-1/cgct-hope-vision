import {list} from '../_lib.js';
export const onRequestGet=async({env})=>Response.json(await list(env));
