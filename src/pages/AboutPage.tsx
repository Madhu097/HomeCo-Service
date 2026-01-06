import { motion } from 'framer-motion';
import { Shield, Users, Award, Clock } from 'lucide-react';

const AboutPage = () => {
    return (
        <div className="min-h-screen bg-gray-50 pt-20 pb-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-16"
                >
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">About HomeCo</h1>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        We are dedicated to connecting homeowners with the most reliable, skilled, and vetted service professionals in their area.
                    </p>
                </motion.div>

                {/* Mission Section */}
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-16">
                    <div className="grid md:grid-cols-2 gap-0">
                        <div className="p-12 flex flex-col justify-center">
                            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
                            <p className="text-gray-600 leading-relaxed text-lg">
                                At HomeCo, our mission is simple: to make home maintenance effortless and worry-free. We believe that finding a trustworthy plumber, electrician, or cleaner shouldn't be a hassle. We're building the most trusted platform for home services, where quality and reliability are guaranteed.
                            </p>
                        </div>
                        <div className="bg-primary-600 p-12 flex items-center justify-center">
                            <Shield className="w-48 h-48 text-white opacity-90" />
                        </div>
                    </div>
                </div>

                {/* Values Grid */}
                <div className="grid md:grid-cols-3 gap-8 mb-16">
                    <motion.div
                        whileHover={{ y: -5 }}
                        className="bg-white p-8 rounded-xl shadow-md text-center"
                    >
                        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Users className="w-8 h-8 text-blue-600" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-3">Community First</h3>
                        <p className="text-gray-600">
                            Building strong local communities by connecting neighbors with trusted local experts.
                        </p>
                    </motion.div>

                    <motion.div
                        whileHover={{ y: -5 }}
                        className="bg-white p-8 rounded-xl shadow-md text-center"
                    >
                        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Award className="w-8 h-8 text-green-600" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-3">Quality Guaranteed</h3>
                        <p className="text-gray-600">
                            Every service provider is rigorously vetted to ensure top-notch quality and safety.
                        </p>
                    </motion.div>

                    <motion.div
                        whileHover={{ y: -5 }}
                        className="bg-white p-8 rounded-xl shadow-md text-center"
                    >
                        <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Clock className="w-8 h-8 text-purple-600" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-3">Reliability</h3>
                        <p className="text-gray-600">
                            We value your time. Punctuality and clear communication are our core standards.
                        </p>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default AboutPage;
