import {putQuote} from "../quote/quoteSlice.ts";
import type {AppDispatch} from "../../app/store.ts";

export const fetchQuotes = () => {
    return (dispatch:AppDispatch) => {
        dispatch(putQuote("Pending..."));
        fetch("https://api.gameofthronesquotes.xyz/v1/random")
            .then(res => res.json())
            .then(data => dispatch(putQuote(data.sentence)))
            .catch(()=> dispatch(putQuote("Falied to fetch quote")))
    }
}