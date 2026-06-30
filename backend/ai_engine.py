import re

def extract_experience_years(resume_text: str) -> int:
    """
    Very basic heuristic to extract years of experience from text.
    Looks for patterns like '5 years of experience', '3+ years', etc.
    """
    pattern = r'(\d+)\+?\s*years?'
    matches = re.findall(pattern, resume_text.lower())
    if matches:
        # Return the maximum found year just as a basic heuristic
        try:
            return max([int(m) for m in matches])
        except:
            pass
    return 0

def calculate_ai_score(resume_text: str, required_skills: list[str], min_experience: int, job_description: str) -> dict:
    """
    Calculates a score out of 100 based on the resume text.
    - Skills (30 points)
    - Experience (30 points)
    - Education/Certifications (20 points)
    - Project Relevance (20 points) - Simulated
    """
    score = 0.0
    feedback = []
    
    resume_lower = resume_text.lower()
    
    # 1. Technical Skills (30 pts)
    if not required_skills:
        skill_score = 30.0
        feedback.append("No specific skills required.")
    else:
        matched_skills = [skill for skill in required_skills if skill.lower().strip() in resume_lower]
        skill_score = min(30.0, len(matched_skills) * (30.0 / len(required_skills)))
        feedback.append(f"Matched skills: {', '.join(matched_skills) if matched_skills else 'None'}")
    score += skill_score
    
    # 2. Experience (30 pts)
    extracted_exp = extract_experience_years(resume_text)
    if min_experience <= 0:
        exp_score = 30.0
    elif extracted_exp >= min_experience:
        exp_score = 30.0
    else:
        exp_score = (extracted_exp / min_experience) * 30.0
    score += exp_score
    feedback.append(f"Extracted experience: {extracted_exp} years (Required: {min_experience})")
    
    # 3. Education (20 pts)
    if any(degree in resume_lower for degree in ["bachelor", "bsc", "b.a", "b.s", "master", "msc", "phd"]):
        score += 20.0
        feedback.append("Found degree mentions.")
    else:
        feedback.append("No clear degree mentions found.")
        
    # 4. Project Relevance (20 pts)
    # Since we aren't using an LLM here, we'll do a simple keyword overlap with job description
    desc_words = set(re.findall(r'\w+', job_description.lower()))
    resume_words = set(re.findall(r'\w+', resume_lower))
    
    # Exclude common stop words for a better overlap check
    stop_words = {"and", "the", "a", "an", "of", "to", "in", "for", "with", "on", "at", "by", "from"}
    desc_words = desc_words - stop_words
    
    if desc_words:
        overlap = len(desc_words.intersection(resume_words))
        relevance = min(20.0, (overlap / len(desc_words)) * 40.0) # Multiply by 40 to make it easier to score points
        score += relevance
    else:
        score += 20.0
        
    feedback.append(f"Project/Description relevance score estimated based on keyword overlap.")
    
    import json
    return {
        "total_score": round(score, 2),
        "details": json.dumps(feedback)
    }
