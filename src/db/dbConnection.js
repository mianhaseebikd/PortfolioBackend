import mongoose from 'mongoose';
import dns from "dns";

// Force IPv4 (SRV + Atlas issues fix)
dns.setDefaultResultOrder("ipv4first");
dns.setServers(["1.1.1.1", "8.8.8.8"]);

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("DB Connected Successfully");
    } catch (error) {
        console.log("DB Error:", error.message);
        process.exit(1);
    }
};

export { connectDB };