const passport = require("passport");
const LocalStrategy = require("passport-local").Strategy;
const bcrypt = require("bcrypt");
const { prisma } = require('./prisma.js');

passport.use(new LocalStrategy(async (name, password, done) => {
    try {
        const user = await prisma.user.findFirst({
            where: {
                name: name
            }
        });

        if (!user) {
            return done(null, false);
        }
        const match = await bcrypt.compare(password, user.password);
        if (!match) {
            return done(null, false);
        }
        return done(null, user);
    } catch (error) {
        return done(error);
    }
}));

passport.serializeUser((user,done)=>{
    done(null,user.id);
})

passport.deserializeUser(async(id,done)=>{
    const user  = await prisma.user.findUnique({
        where:{id}
    });
    done(null,user);
})