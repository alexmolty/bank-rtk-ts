import {useState} from "react";
import {fetchQuotes} from "../features/api/quoteAction.ts";
import {deposit, withdraw} from "../features/account/balanceSlice.ts";
import {useAppDispatch, useAppSelector} from "../app/hooks.ts";

const Operation = () => {
    const [sum, setSum] = useState(0);
    const quote = useAppSelector(state => state.quote);
    const dispatch = useAppDispatch();

    return (
        <>
            <div className={"flex justify-center"}>
                <button
                    className={"bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 text-lg rounded-lg"}
                    onClick={() => dispatch(withdraw(sum))}>Withdraw
                </button>
                <input
                    className={"text-center border rounded-lg text-white px-2 py-1 font-bold"}
                    type="number"
                    onChange={e => setSum(+e.target.value)}
                    value={sum}
                />
                <button
                    className={"bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 text-lg rounded-lg"}
                    onClick={() => dispatch(deposit(sum))}>Deposit
                </button>
            </div>
            <div className={"flex justify-center"}>
                <button
                    className={"bg-blue-500 hover:bg-blue-600 text-white font-bold rounded-4xl text-lg py-2 px-9 m-10"}
                    onClick={() => dispatch(fetchQuotes())}
                >Get Quote
                </button>
            </div>
            <h3 className={"text-white text-5xl text-center"}>{quote}</h3>
        </>
    );
};

export default Operation;