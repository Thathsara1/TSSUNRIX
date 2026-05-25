<?php include 'header.php'; ?>

<main>
    <!-- Page Terminal Header -->
    <section class="page-header">
        <div class="header-glow-emitter"></div>
        <div class="container header-center-block">
            <span class="header-pre-title">Secure Connection</span>
            <h1 class="header-title-large">Contact <span class="text-gradient">TSSUNRIX</span></h1>
            <p class="header-subtitle-text">Initialize communication pipelines with our software architecture nodes.</p>
        </div>
    </section>

    <!-- Interactive Comms Grid Section -->
    <section class="contact-section">
        <div class="container">
            <div class="contact-matrix-grid">
                
                <!-- Information Hub Module -->
                <div class="contact-info-panel">
                    <div class="panel-header-block">
                        <h2>Initialize Link</h2>
                        <p>Have a project design framework in mind? Let's synchronize objectives and construct high-impact digital products together.</p>
                    </div>
                    
                    <div class="comms-directory">
                        <!-- Location Element -->
                        <div class="comms-node-item">
                            <div class="comms-node-icon">
                                <i class="fas fa-map-marker-alt"></i>
                            </div>
                            <div class="comms-node-data">
                                <h3>Operational Center</h3>
                                <p>Balangoda, Sri Lanka.</p>
                            </div>
                        </div>
                        
                        <!-- Phone Element -->
                        <div class="comms-node-item">
                            <div class="comms-node-icon">
                                <i class="fas fa-phone"></i>
                            </div>
                            <div class="comms-node-data">
                                <h3>Voice Pipeline</h3>
                                <p>+94 715 466251</p>
                            </div>
                        </div>
                        
                        <!-- Email Element -->
                        <div class="comms-node-item">
                            <div class="comms-node-icon">
                                <i class="fas fa-envelope"></i>
                            </div>
                            <div class="comms-node-data">
                                <h3>Data Ingestion</h3>
                                <p class="text-highlight">tssunrix.power@gmail.com</p>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Network Node Social Links -->
                    <div class="social-comms-dock">
                        <h3>Social Matrix</h3>
                        <div class="social-icon-row">
                            <a href="#" class="social-node-link" aria-label="Facebook"><i class="fab fa-facebook"></i></a>
                            <a href="#" class="social-node-link" aria-label="Twitter"><i class="fab fa-twitter"></i></a>
                            <a href="#" class="social-node-link" aria-label="LinkedIn"><i class="fab fa-linkedin"></i></a>
                            <a href="#" class="social-node-link" aria-label="GitHub"><i class="fab fa-github"></i></a>
                        </div>
                    </div>
                </div>
                
                <!-- Secure Transmission Form Panel -->
                <div class="contact-form-panel">
                    <div id="form-status"></div>
                    
                    <form id="contact-form" class="cyber-form-secure">
                        <div class="cyber-form-group">
                            <label class="form-node-label">Identity Token</label>
                            <input type="text" name="name" id="name" class="cyber-form-input" placeholder="Your Name" required>
                        </div>
                        
                        <div class="cyber-form-group">
                            <label class="form-node-label">Routing Mail Address</label>
                            <input type="email" name="email" id="email" class="cyber-form-input" placeholder="name@domain.com" required>
                        </div>
                        
                        <div class="cyber-form-group">
                            <label class="form-node-label">Voice Channel (Optional)</label>
                            <input type="tel" name="phone" id="phone" class="cyber-form-input" placeholder="+94 XX XXX XXXX">
                        </div>
                        
                        <div class="cyber-form-group">
                            <label class="form-node-label">System Objective</label>
                            <div class="cyber-select-wrapper">
                                <select name="service" id="service" class="cyber-form-select" required>
                                    <option value="" disabled selected>Select System Service</option>
                                    <option value="Web Architecture Node">Web Architecture Node</option>
                                    <option value="Mobile Ecosystem Node">Mobile Ecosystem Node</option>
                                    <option value="Custom Software Framework">Custom Software Framework</option>
                                    <option value="Cloud Infrastructure Suite">Cloud Infrastructure Suite</option>
                                </select>
                            </div>
                        </div>
                        
                        <div class="cyber-form-group">
                            <label class="form-node-label">Project Parameters</label>
                            <textarea name="message" id="message" class="cyber-form-textarea" rows="5" placeholder="Outline your requirements, technology scope, or product design targets..." required></textarea>
                        </div>
                        
                        <button type="submit" class="btn-submit-cyber" id="submit-btn">
                            <span>Submit Request</span> 
                            <i class="fas fa-paper-plane link-slide-arrow"></i>
                        </button>
                    </form>
                </div>

            </div>
        </div>
    </section>

    <!-- Geographic Coordinates Map Segment -->
    <section class="map-section">
        <div class="container">
            <div class="map-frame-enclosure">
                <div class="map-outer-border">
                    <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126731.4!2d80.5883329!3d6.6481928!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae3f38c8ac09c9b%3A0xa3f3b7c8d9e5f6a7!2sBalangoda%20Town!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus" width="100%" height="450" style="border:0;" allowfullscreen="" loading="lazy"></iframe>
                </div>
            </div>
        </div>
    </section>
</main>

<?php include 'footer.php'; ?>