// TODO: WHATEVER THE FUCK IS WRONG HERE
// Pass type import
const extractPassInfo = (pass) => {
    const exitTimestamp = pass.exit_timestamp ? new Date(pass.exit_timestamp) : new Date();
    const entryTimestamp = pass.entry_timestamp ? new Date(pass.entry_timestamp) : new Date();
    const date = exitTimestamp.toISOString().split('T')[0];
    const exitHour = exitTimestamp.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    const entryHour = entryTimestamp.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    return {
        id: pass.id,
        date,
        exitHour,
        entryHour,
        type: pass.type ?? 'defaultType'
    };
};
export default extractPassInfo;
