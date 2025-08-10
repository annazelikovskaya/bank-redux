import {useState} from 'react';
import {deposit, refresh, withdraw} from "../actions/accountActions.js";
import {useDispatch} from "react-redux";
import {putQuote} from "../actions/quoteAction.js";

const Operation = () => {

    const [sum, setSum] = useState(0);
    const dispatch = useDispatch();

    const fetchQuote = () => {
        dispatch(putQuote('Pending...'));
        fetch('https://api.gameofthronesquotes.xyz/v1/random')
            .then(response => response.json())
            .then(data => dispatch(putQuote(data.sentence)))
            .catch(() => dispatch(putQuote('Failed to fetch quote')));
    }

    return (
     <>
        <div className={'flex justify-center'}>
            <button
                className={'bg-blue-500 hover:bg-blue-600 text-white font-bold text-lg rounded-lg py-2 px-4'}
                onClick={() => dispatch(withdraw(sum))}>Withdraw</button>
            <input
                className={'text-center border rounded-lg text-black mx-2'}
                type="number"
                onChange={e => setSum(+e.target.value)}
                value={sum}
            />
            <button
                className={'bg-blue-500 hover:bg-blue-600 text-white font-bold text-lg rounded-lg py-2 px-4'}
                onClick={() => dispatch(deposit(sum))}>Deposit</button>
            {/*<button
                className={'bg-blue-500 hover:bg-blue-600 text-white font-bold text-lg rounded-lg py-2 px-4 mx-2'}
                onClick={() => {
                dispatch(refresh())
                setSum(0);
            }}>Refresh</button>*/}
        </div>

        <div className={'flex justify-center'}>
            <button
                onClick={fetchQuote}
                className={'bg-blue-300 hover:bg-blue-400 text-white font-bold text-lg rounded-lg py-2 px-9'}> GET QUOTE</button>
        </div>

    </>

    );
};

export default Operation;