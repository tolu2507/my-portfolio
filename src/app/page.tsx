"use client"; // Client-side

import {
  Container,
  Grid,
  Card,
  CardContent,
  List,
  ListItem,
  ListItemText,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TextField,
  Box,
  Typography,
  Button,
} from "@mui/material";
import { motion } from "framer-motion";
import Link from "next/link";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";

export default function Home() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #1a237e 0%, #00695c 50%, #1a237e 100%)",
        color: "white",
        position: "relative",
        overflow: "hidden",
      }}>
      {/* Scattered Faded Glassmorphic Bubbles with Varied Sizes */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          overflow: "hidden",
          pointerEvents: "none",
        }}>
        <Box
          sx={{
            position: "absolute",
            top: "10%",
            left: "10%",
            width: 200,
            height: 200,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.05)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,0.1)",
            opacity: 0.3,
          }}
        />
        <Box
          sx={{
            position: "absolute",
            bottom: "15%",
            right: "20%",
            width: 150,
            height: 150,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.05)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,0.1)",
            opacity: 0.3,
          }}
        />
        <Box
          sx={{
            position: "absolute",
            top: "30%",
            right: "5%",
            width: 100,
            height: 100,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.05)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,0.1)",
            opacity: 0.3,
          }}
        />
        <Box
          sx={{
            position: "absolute",
            bottom: "40%",
            left: "15%",
            width: 250,
            height: 250,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.05)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,0.1)",
            opacity: 0.3,
          }}
        />
        <Box
          sx={{
            position: "absolute",
            top: "60%",
            left: "50%",
            width: 180,
            height: 180,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.05)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,0.1)",
            opacity: 0.3,
          }}
        />
        <Box
          sx={{
            position: "absolute",
            bottom: "5%",
            right: "10%",
            width: 120,
            height: 120,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.05)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,0.1)",
            opacity: 0.3,
          }}
        />
        <Box
          sx={{
            position: "absolute",
            top: "5%",
            left: "30%",
            width: 300,
            height: 300,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.05)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,0.1)",
            opacity: 0.3,
          }}
        />
        <Box
          sx={{
            position: "absolute",
            bottom: "25%",
            right: "5%",
            width: 130,
            height: 130,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.05)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,0.1)",
            opacity: 0.3,
          }}
        />
        <Box
          sx={{
            position: "absolute",
            top: "45%",
            left: "20%",
            width: 220,
            height: 220,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.05)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,0.1)",
            opacity: 0.3,
          }}
        />
        <Box
          sx={{
            position: "absolute",
            bottom: "10%",
            left: "40%",
            width: 170,
            height: 170,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.05)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,0.1)",
            opacity: 0.3,
          }}
        />
      </Box>

      {/* Hero Section */}
      <Container maxWidth="lg" sx={{ py: 20, textAlign: "center", mt: "64px" }}>
        {" "}
        {/* Offset for sticky nav */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}>
          <Card
            sx={{
              background: "rgba(255,255,255,0.1)",
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(255,255,255,0.2)",
              borderRadius: 4,
              p: 4,
              maxWidth: 600,
              mx: "auto",
            }}>
            <Typography variant="h2" gutterBottom>
              Tolulope Bamisile
            </Typography>
            <Typography variant="h5">
              Fullstack Web Developer & Designer
            </Typography>
            <Typography sx={{ mt: 2 }}>
              Road 7a shafaudeen bello street lekki scheme 2, Lagos State ·
              07038968337, 08107549195 · tolulopebamisile@gmail.com ·
              linkedin.com/in/tolulope-bamisile-3158bb231 · tolusneh17
            </Typography>
            <Button
              variant="contained"
              color="secondary"
              href="/Tolulope.pdf"
              download
              sx={{ mt: 4 }}>
              Download CV
            </Button>
          </Card>
        </motion.div>
      </Container>

      {/* About Section */}
      <Container id="about" maxWidth="lg" sx={{ py: 8 }}>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}>
          <Card
            sx={{
              background: "rgba(255,255,255,0.1)",
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(255,255,255,0.2)",
              borderRadius: 4,
              p: 4,
            }}>
            <Typography variant="h4" gutterBottom>
              About Me
            </Typography>
            <Typography>
              Experienced software developer with over 5 years of professional
              experience in designing and implementing innovative digital
              solutions. Proficient in a wide array of technologies including
              React, React Native, Next.js, Node.js, Angular, Ionic, Cordova,
              MongoDB, MySQL, and AWS. Demonstrated ability to develop web and
              mobile applications that enhance user experience and drive
              business growth. Passionate about leveraging my diverse skill set
              to solve complex problems and deliver high-quality results.
              Dedicated to continuous learning and staying at the forefront of
              technological advancements to provide cutting-edge solutions. I
              thrive in collaborative environments and am committed to using my
              expertise to bring impactful solutions to life.
            </Typography>
          </Card>
        </motion.div>
      </Container>

      {/* Skills Section */}
      <Container id="skills" maxWidth="lg" sx={{ py: 8 }}>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}>
          <Card
            sx={{
              background: "rgba(255,255,255,0.1)",
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(255,255,255,0.2)",
              borderRadius: 4,
              p: 4,
            }}>
            <Typography variant="h4" gutterBottom>
              Skills
            </Typography>
            <TableContainer
              component={Paper}
              sx={{ background: "transparent" }}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Category</TableCell>
                    <TableCell>Technologies</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  <TableRow>
                    <TableCell>Frontend Stack</TableCell>
                    <TableCell>
                      JavaScript, React, React-Native, Typescript, NextJs,
                      Angular, Capacitor, Cordova, Ionic.
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Backend Stack</TableCell>
                    <TableCell>
                      Nodejs, ExpressJs, Python, Graphql, REST API’s, Nestjs
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Databases</TableCell>
                    <TableCell>MongoDB, MySQL, SupaBase, PostgresSQL</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Test</TableCell>
                    <TableCell>Jest.</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Cloud Service</TableCell>
                    <TableCell>Firebase. Aws services, Supabase</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TableContainer>
          </Card>
        </motion.div>
      </Container>

      {/* Experience Section */}
      <Container id="experience" maxWidth="lg" sx={{ py: 8 }}>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}>
          <Card
            sx={{
              background: "rgba(255,255,255,0.1)",
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(255,255,255,0.2)",
              borderRadius: 4,
              p: 4,
            }}>
            <Typography variant="h4" gutterBottom>
              Experience
            </Typography>
            <Grid container spacing={4}>
              <Grid>
                <Typography variant="h6">
                  Mobile Application Developer, P2Vest (2025 – Present)
                </Typography>
                <List>
                  <ListItem>
                    <ListItemText primary="Developing mobile apps with seamless payment integrations and user flows." />
                  </ListItem>
                </List>
              </Grid>
              <Grid>
                <Typography variant="h6">
                  Fullstack Developer, Seedspike Limited (2024 – Present)
                </Typography>
                <List>
                  <ListItem>
                    <ListItemText primary="Building scalable fullstack web applications." />
                  </ListItem>
                </List>
              </Grid>
              <Grid>
                <Typography variant="h6">
                  Mobile App Engineer, Lights On Heights (September 2020 –
                  Present)
                </Typography>
                <List>
                  <ListItem>
                    <ListItemText primary="Application Development: Collaborate with cross-functional teams to gather requirements and translate them into functional mobile applications. Develop mobile applications for various platforms such as iOS (iPhone and iPad) or Android, using programming languages like Swift, Objective-C, Java, Kotlin, or React Native." />
                  </ListItem>
                  <ListItem>
                    <ListItemText primary="Code Implementation: Write clean, maintainable, and efficient code to implement application features, user interfaces, and backend functionality. Ensure proper integration of backend services, APIs, and third-party libraries." />
                  </ListItem>
                  <ListItem>
                    <ListItemText primary="UI/UX Design: Work closely with designers to implement user interfaces that are visually appealing, intuitive, and responsive. Provide input and suggestions on UI/UX designs to enhance user experience." />
                  </ListItem>
                  <ListItem>
                    <ListItemText primary="Testing and Debugging: Perform unit testing, bug fixing, and troubleshooting to identify and resolve issues or performance bottlenecks. Conduct regular code reviews to maintain code quality and identify areas for improvement." />
                  </ListItem>
                  <ListItem>
                    <ListItemText primary="Performance Optimization: Optimize mobile applications for speed, efficiency, and stability. Identify and address performance bottlenecks, memory leaks, and other issues that may affect the user experience." />
                  </ListItem>
                  <ListItem>
                    <ListItemText primary="Documentation: Create and maintain technical documentation, including app architecture, code documentation, and user guides. Ensure documentation is up to date and accessible to the development team." />
                  </ListItem>
                  <ListItem>
                    <ListItemText primary="Collaboration and Communication: Collaborate effectively with cross-functional teams, including designers, project managers, and quality assurance testers, to deliver high-quality mobile applications. Communicate project progress, challenges, and solutions to team members and stakeholders." />
                  </ListItem>
                </List>
              </Grid>
              <Grid>
                <Typography variant="h6">
                  Full-Stack Engineer, Expaatify Solutions Limited (June 2017 –
                  December 2019)
                </Typography>
                <List>
                  <ListItem>
                    <ListItemText primary="Developing and maintaining software applications, codes, and programs as assigned by the Company." />
                  </ListItem>
                  <ListItem>
                    <ListItemText primary="Participating in code reviews, testing, and debugging activities." />
                  </ListItem>
                  <ListItem>
                    <ListItemText primary="Collaborating with the team to ensure the timely completion of projects." />
                  </ListItem>
                  <ListItem>
                    <ListItemText primary="Following established coding standards and practices." />
                  </ListItem>
                  <ListItem>
                    <ListItemText primary="Conduct regular research to stay updated on emerging technologies and industry trends." />
                  </ListItem>
                </List>
              </Grid>
              <Grid>
                <Typography variant="h6">
                  Full-Stack Engineer, Haulway, Limited (August 2023 – October
                  2023)
                </Typography>
                <List>
                  <ListItem>
                    <ListItemText primary="Managing the cloud orchestration of the organization." />
                  </ListItem>
                  <ListItem>
                    <ListItemText primary="Developing the backend for the organization using stacks like Featherjs, Medusajs." />
                  </ListItem>
                  <ListItem>
                    <ListItemText primary="Collaborating with the team to ensure the timely completion of projects." />
                  </ListItem>
                  <ListItem>
                    <ListItemText primary="Established coding standards and practices are aways followed." />
                  </ListItem>
                  <ListItem>
                    <ListItemText primary="Conduct regular research to stay updated on emerging technologies and industry trends." />
                  </ListItem>
                </List>
              </Grid>
              <Grid>
                <Typography variant="h6">
                  Mobile Developer, Bincom Dev Center (January 2018 – August
                  2020)
                </Typography>
                <List>
                  <ListItem>
                    <ListItemText primary="Ensured good coding practice in a team of seven through regular code reviews and implementing coding standards." />
                  </ListItem>
                  <ListItem>
                    <ListItemText primary="Optimized codebase performance through troubleshooting and debugging. · Designed, tested, and implemented user interface components when creating cutting edge digital solutions." />
                  </ListItem>
                  <ListItem>
                    <ListItemText primary="Developed quality assurance procedures such as unit testing and code analysis to minimize coding errors." />
                  </ListItem>
                  <ListItem>
                    <ListItemText primary="Maintained and upgraded existing web-based systems including databases and codebase, increasing team efficiency." />
                  </ListItem>
                  <ListItem>
                    <ListItemText primary="Assessed and interpreted application product briefs and specifications to exceed client usability requirements." />
                  </ListItem>
                </List>
              </Grid>
              <Grid>
                <Typography variant="h6">
                  IT Project Manager, Bincom Dev Center (September 2018 –
                  September 2019)
                </Typography>
                <List>
                  <ListItem>
                    <ListItemText primary="Enhanced project transparency and accountability with rigorous evaluation and record keeping." />
                  </ListItem>
                  <ListItem>
                    <ListItemText primary="Maintained project schedules by managing deadlines and adjusting workflows to suit." />
                  </ListItem>
                  <ListItem>
                    <ListItemText primary="Maximized communication and transparency between clients, internal departments, and stakeholders." />
                  </ListItem>
                  <ListItem>
                    <ListItemText primary="Studied completed projects to pinpoint opportunities for improvement." />
                  </ListItem>
                  <ListItem>
                    <ListItemText primary="Drafted financial budgets and secured funding for proposed activities." />
                  </ListItem>
                  <ListItem>
                    <ListItemText primary="Communicated project progress and challenges to stakeholders for decision-making purposes." />
                  </ListItem>
                  <ListItem>
                    <ListItemText primary="Applied project management methodologies to drive and deliver projects." />
                  </ListItem>
                </List>
              </Grid>
            </Grid>
          </Card>
        </motion.div>
      </Container>

      {/* Projects Section (From Activities + Others) */}
      <Container id="projects" maxWidth="lg" sx={{ py: 8 }}>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}>
          <Card
            sx={{
              background: "rgba(255,255,255,0.1)",
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(255,255,255,0.2)",
              borderRadius: 4,
              p: 4,
            }}>
            <Typography variant="h4" gutterBottom>
              Projects
            </Typography>
            <Grid container spacing={4}>
              <Grid>
                <Card
                  sx={{
                    background: "rgba(255,255,255,0.1)",
                    backdropFilter: "blur(10px)",
                    border: "1px solid rgba(255,255,255,0.2)",
                  }}>
                  <CardContent>
                    <Typography variant="h6">
                      Limestone Security Application
                    </Typography>
                    <Typography>
                      Developed limestone security application that helps to
                      respond to panic alert, access gate pass to the estate
                      where it is being used and doing so making the estate
                      safer.
                    </Typography>
                    <Typography sx={{ mt: 2 }}>
                      Tech: React Native, Firebase, etc.
                    </Typography>
                    <Button
                      variant="outlined"
                      color="inherit"
                      href="https://play.google.com/store/apps/details?id=com.limestoneestatesecurityapp&pcampaignid=web_share"
                      target="_blank"
                      sx={{ mt: 2 }}>
                      View on Play Store
                    </Button>
                    <Button
                      variant="outlined"
                      color="inherit"
                      href="https://play.google.com/store/apps/details?id=com.limestoneestatesecurityapp&pcampaignid=web_share"
                      target="_blank"
                      sx={{ mt: 2, ml: 2 }}>
                      View on App Store
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
              <Grid>
                <Card
                  sx={{
                    background: "rgba(255,255,255,0.1)",
                    backdropFilter: "blur(10px)",
                    border: "1px solid rgba(255,255,255,0.2)",
                  }}>
                  <CardContent>
                    <Typography variant="h6">Limestone SuperApp</Typography>
                    <Typography>
                      Developed Limestone SuperApp that helps to manage and
                      protect an Estate, the SuperApp also helps with making
                      financials payment of dues and payment seamless, an i was
                      able to achieve this with my team.
                    </Typography>
                    <Typography sx={{ mt: 2 }}>
                      Tech: React Native, Supabase, AWS.
                    </Typography>
                    <Button
                      variant="outlined"
                      color="inherit"
                      href="https://play.google.com/store/apps/details?id=com.stonecircle.community&pcampaignid=web_share"
                      target="_blank"
                      sx={{ mt: 2 }}>
                      View on Play Store
                    </Button>
                    <Button
                      variant="outlined"
                      color="inherit"
                      href="https://play.google.com/store/apps/details?id=com.stonecircle.community&pcampaignid=web_share"
                      target="_blank"
                      sx={{ mt: 2, ml: 2 }}>
                      View on App Store
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
              {/* Add more projects from past convos, with placeholders */}
              <Grid>
                <Card
                  sx={{
                    background: "rgba(255,255,255,0.1)",
                    backdropFilter: "blur(10px)",
                    border: "1px solid rgba(255,255,255,0.2)",
                  }}>
                  <CardContent>
                    <Typography variant="h6">Feed me</Typography>
                    <Typography>Shopping for food made easy with Ai</Typography>
                    <Typography sx={{ mt: 2 }}>
                      Tech: Next.js, Supabase, MUI.
                    </Typography>
                    <Button
                      variant="outlined"
                      color="inherit"
                      href="https://www.shopfeedme.com/"
                      target="_blank"
                      sx={{ mt: 2 }}>
                      View Website
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
              <Grid>
                <Card
                  sx={{
                    background: "rgba(255,255,255,0.1)",
                    backdropFilter: "blur(10px)",
                    border: "1px solid rgba(255,255,255,0.2)",
                  }}>
                  <CardContent>
                    <Typography variant="h6">
                      Industrial Equipment Website
                    </Typography>
                    <Typography>
                      Site for spare parts sales (generators, etc.).
                    </Typography>
                    <Typography sx={{ mt: 2 }}>
                      Tech: Next.js, Material-UI.
                    </Typography>
                    <Button
                      variant="outlined"
                      color="inherit"
                      href="https://lischor.online/argenta/v1"
                      target="_blank"
                      sx={{ mt: 2 }}>
                      View Website
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
              <Grid>
                <Card
                  sx={{
                    background: "rgba(255,255,255,0.1)",
                    backdropFilter: "blur(10px)",
                    border: "1px solid rgba(255,255,255,0.2)",
                  }}>
                  <CardContent>
                    <Typography variant="h6">Expaattify website</Typography>
                    <Typography>
                      Connect with mentor
                    </Typography>
                    <Typography sx={{ mt: 2 }}>
                      Tech: Next.js, Material-UI.React-native
                    </Typography>
                    <Button
                      variant="outlined"
                      color="inherit"
                      href="https://www.expaat.co/"
                      target="_blank"
                      sx={{ mt: 2 }}>
                      View Website
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </Card>
        </motion.div>
      </Container>

      {/* Education Section */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}>
          <Card
            sx={{
              background: "rgba(255,255,255,0.1)",
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(255,255,255,0.2)",
              borderRadius: 4,
              p: 4,
            }}>
            <Typography variant="h4" gutterBottom>
              Education
            </Typography>
            <Typography>
              September 2015: Bachelor of Engineering, Federal University of
              Technology Akure.
            </Typography>
          </Card>
        </motion.div>
      </Container>

      {/* Contact Section - Stacked Fields */}
      <Container id="contact" maxWidth="lg" sx={{ py: 8 }}>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}>
          <Card
            sx={{
              background: "rgba(255,255,255,0.1)",
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(255,255,255,0.2)",
              borderRadius: 4,
              p: 4,
            }}>
            <Typography variant="h4" gutterBottom>
              Contact
            </Typography>
            <Grid container spacing={2} flexDirection={'column'}>
              <Grid>
                <TextField
                  fullWidth
                  label="Name"
                  variant="outlined"
                  sx={{ background: "rgba(255,255,255,0.05)" }}
                />
              </Grid>
              <Grid>
                <TextField
                  fullWidth
                  label="Email"
                  variant="outlined"
                  sx={{ background: "rgba(255,255,255,0.05)" }}
                />
              </Grid>
              <Grid>
                <TextField
                  fullWidth
                  label="Message"
                  multiline
                  rows={4}
                  variant="outlined"
                  sx={{ background: "rgba(255,255,255,0.05)" }}
                />
              </Grid>
              <Grid>
                <Button variant="contained" color="secondary" fullWidth>
                  Send Message
                </Button>
              </Grid>
            </Grid>
            <Box sx={{ mt: 4, textAlign: "center" }}>
              <Link href="https://github.com/yourusername" passHref>
                <GitHubIcon sx={{ mx: 2, color: "white" }} />
              </Link>
              <Link
                href="https://linkedin.com/in/tolulope-bamisile-3158bb231"
                passHref>
                <LinkedInIcon sx={{ mx: 2, color: "white" }} />
              </Link>
            </Box>
          </Card>
        </motion.div>
      </Container>

      <Box sx={{ py: 4, textAlign: "center", background: "rgba(0,0,0,0.2)" }}>
        <Typography>© 2025 Tolulope Bamisile. All rights reserved.</Typography>
      </Box>
    </Box>
  );
}
