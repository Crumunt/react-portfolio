export default function Input({ inputID, inputType = 'text', placeholder = 'default' }) {
    const isTextarea = inputType === 'textarea';

    return isTextarea ? (
        <textarea
            id={inputID}
            placeholder={placeholder}
            rows={4}
            className={`w-full p-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg 
        focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent 
        text-white placeholder-gray-300 resize-none`}
        />
    ) : (
        <input
            id={inputID}
            type={inputType}
            placeholder={placeholder}
            className={`w-full p-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg 
        focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent 
        text-white placeholder-gray-300`}
        />
    );
}
