import Section from "../Section";
import Label from '../form/Label';
import Input from '../form/Input';

export default function Contact() {
    return (
        <Section isAlter={true} sectionID={'contact-me'}>
            <div className="relative z-10 flex items-center justify-center min-h-screen px-4 mx-auto max-w-screen-xl text-center gap-16 py-8">
                <div className="max-w-4xl mx-auto text-center">
                    {/* Glassmorphism container for title and description */}
                    <div className="bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 p-8 mb-8 shadow-2xl">
                        <h2 className="text-3xl font-semibold mb-6 text-white">Contact Me</h2>
                        <p className="text-gray-200 mb-0">
                            We use an agile approach to test assumptions and connect with the needs of your audience early and often.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Glassmorphism form container */}
                        <div className="bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 p-8 shadow-2xl">
                            <form className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <Label htmlFor='first-name' label="First Name" />
                                        <Input
                                            inputID='first-name'
                                            placeholder="Bonnie"
                                        />
                                    </div>
                                    <div>
                                        <Label htmlFor='last-name' label="last Name" />
                                        <Input
                                            inputID='last-name'
                                            placeholder="Green"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <Label htmlFor='email' label="Your Email" />
                                    <Input
                                        inputID='email'
                                        inputType="email"
                                        placeholder="BonnieGreen@gmail.com"
                                    />
                                </div>
                                <div>
                                    <Label htmlFor='phone' label="Phone Number" />
                                    <Input
                                        inputID='phone'
                                        placeholder="+639123456789"
                                    />
                                </div>
                                <div>
                                     <Label htmlFor='message' label="Your Message" />
                                    <Input
                                        inputID='message'
                                        inputType="textarea"
                                        placeholder="Leave a comment..."
                                    />
                                </div>
                                <button
                                    type="submit"
                                    className="w-full mt-6 py-3 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 rounded-lg text-white font-semibold focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-offset-2 focus:ring-offset-transparent transition-all duration-200 shadow-lg backdrop-blur-sm"
                                >
                                    Send message
                                </button>
                            </form>
                        </div>

                        {/* Enhanced glassmorphism info container */}
                        <div className="relative bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 p-8 shadow-2xl text-left space-y-6 overflow-hidden">
                            {/* Additional glass layer for depth */}
                            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-2xl"></div>
                            <div className="relative z-10 space-y-6">
                                <div>
                                    <h3 className="text-lg font-semibold text-white mb-2">Address:</h3>
                                    <p className="text-gray-100">Science City of Muñoz, Nueva Ecija. Philippines</p>
                                    <p className="text-gray-100">Zip Code/Postal code: 3119</p>
                                </div>

                                <div>
                                    <h3 className="text-lg font-semibold text-white mb-2">Call us:</h3>
                                    <p className="text-gray-100 font-medium">+63 919 567 0977</p>
                                    <p className="text-gray-200 text-sm leading-relaxed">Feel free to reach out — I&apos;m always happy to help.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Section>
    );
}