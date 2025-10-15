Pod::Spec.new do |s|
  s.name         = 'ffmpeg-kit-react-native'
  s.version      = '0.0.1'
  s.summary      = 'Custom FFmpeg bridge for React Native'
  s.author       = { 'You' => 'you@example.com' }
  s.license      = { :type => 'MIT' }
  s.homepage     = 'https://example.com'
  s.source       = { :path => '.' }

  s.platform     = :ios, '12.0'
  s.requires_arc = true
  
  s.source_files = 'ios/**/*.{h,m,mm,swift}'
  s.vendored_frameworks = 'ios/Frameworks/*.xcframework'
  s.dependency 'React-Core'

end
