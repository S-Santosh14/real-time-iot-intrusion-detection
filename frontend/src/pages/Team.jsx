import { motion } from 'framer-motion';
import {
  GraduationCap,
  User,
  Users,
  Building2,
  BookOpen,
  Calendar,
  Mail,
  Award,
  MapPin,
} from 'lucide-react';
import { teamInfo } from '../services/mockData';

const team = teamInfo;

export default function Team() {
  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Project <span className="gradient-text">Team</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Meet the team behind this IoT intrusion detection research project
          </p>
        </motion.div>

        {/* Project Title Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-8 mb-8 text-center neon-glow"
        >
          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-accent-400/20 flex items-center justify-center">
            <GraduationCap className="w-8 h-8 text-accent-400" />
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white leading-relaxed">
            {team.projectTitle}
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Student Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-6"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-xl bg-primary-400/20 flex items-center justify-center">
                <User className="w-7 h-7 text-primary-400" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">Student</h3>
                <p className="text-gray-400 text-sm">Researcher & Developer</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <User className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="text-gray-400 text-xs">Name</p>
                  <p className="text-white">{team.student.name}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <BookOpen className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="text-gray-400 text-xs">Registration No.</p>
                  <p className="text-white">{team.student.registration}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="text-gray-400 text-xs">Email</p>
                  <p className="text-white">{team.student.email}</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Guide Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-6"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-xl bg-accent-400/20 flex items-center justify-center">
                <Award className="w-7 h-7 text-accent-400" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">Project Guide</h3>
                <p className="text-gray-400 text-sm">Supervisor</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <User className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="text-gray-400 text-xs">Name</p>
                  <p className="text-white">{team.guide.name}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <BookOpen className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="text-gray-400 text-xs">Designation</p>
                  <p className="text-white">{team.guide.designation}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Users className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="text-gray-400 text-xs">Department</p>
                  <p className="text-white">{team.guide.department}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Institution Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card p-8"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 rounded-xl bg-success-400/20 flex items-center justify-center">
              <Building2 className="w-7 h-7 text-success-400" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">Institution</h3>
              <p className="text-gray-400 text-sm">University Details</p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Building2 className="w-5 h-5 text-gray-500 mt-0.5" />
                <div>
                  <p className="text-gray-400 text-xs">College Name</p>
                  <p className="text-white">{team.institution.name}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Users className="w-5 h-5 text-gray-500 mt-0.5" />
                <div>
                  <p className="text-gray-400 text-xs">Department</p>
                  <p className="text-white">{team.institution.department}</p>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gray-500 mt-0.5" />
                <div>
                  <p className="text-gray-400 text-xs">Address</p>
                  <p className="text-white">{team.institution.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Calendar className="w-5 h-5 text-gray-500 mt-0.5" />
                <div>
                  <p className="text-gray-400 text-xs">Academic Year</p>
                  <p className="text-white">{team.academic.year}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-gray-700 flex flex-wrap items-center justify-center gap-6">
            <div className="text-center">
              <p className="text-2xl font-bold text-accent-400">{team.academic.course}</p>
              <p className="text-gray-400 text-sm">Course</p>
            </div>
            <div className="w-px h-10 bg-gray-700 hidden sm:block" />
            <div className="text-center">
              <p className="text-2xl font-bold text-primary-400">{team.academic.semester}</p>
              <p className="text-gray-400 text-sm">Semester</p>
            </div>
            <div className="w-px h-10 bg-gray-700 hidden sm:block" />
            <div className="text-center">
              <p className="text-2xl font-bold text-success-400">{team.academic.year}</p>
              <p className="text-gray-400 text-sm">Year</p>
            </div>
          </div>
        </motion.div>

        {/* Acknowledgment */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 glass-card p-6 text-center"
        >
          <p className="text-gray-400 text-sm leading-relaxed">
            This project was developed as part of the Final Year Major Project submission.
            We thank the faculty and research community for their guidance and support in
            completing this research on IoT Network Intrusion Detection.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
