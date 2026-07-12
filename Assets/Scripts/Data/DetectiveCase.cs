using System.Collections.Generic;

[System.Serializable]
public class DetectiveCase
{
    public int id;

    public string title;

    public string headline;

    public string description;

    public List<string> evidence = new List<string>();

    public string correctAnswer;

    public string explanation;

    public string learningCard;

    public int xpReward;
}